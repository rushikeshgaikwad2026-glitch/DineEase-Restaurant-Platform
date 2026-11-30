import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../firebase";
import {
  DEFAULT_SETTINGS,
  SAMPLE_CUSTOMIZATIONS,
  SAMPLE_MENU_ITEMS,
  SAMPLE_TABLES,
} from "../data/seedData";
import type {
  CustomizationGroup,
  MenuItem,
  OrderMode,
  PaymentMethod,
  RestaurantSettings,
  RestaurantTable,
} from "../types";

const SLOT_ORDER = [
  "12-00",
  "12-30",
  "13-00",
  "13-30",
  "14-00",
  "14-30",
  "18-00",
  "18-30",
  "19-00",
  "19-30",
  "20-00",
  "20-30",
  "21-00",
  "21-30",
  "22-00",
  "22-30",
];

const clientOrderIdempotency = new Map<string, PrepareOrderResponse>();

function randomHex(bytes: number): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function get90MinBlocksLocal(startSlot: string): string[] {
  const [hh, mm] = startSlot.split("-").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return [];
  const startMinutes = hh * 60 + mm;
  return [0, 30, 60].map((offset) => {
    const total = startMinutes + offset;
    const h = String(Math.floor(total / 60)).padStart(2, "0");
    const m = String(total % 60).padStart(2, "0");
    return `${h}-${m}`;
  });
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function tryPostJson<T>(
  url: string,
  payload: unknown,
  headers: Record<string, string>,
): Promise<{ hitBackend: true; data: T } | { hitBackend: false }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    if (!isJson) {
      // Static hosts (e.g. Firebase Hosting Spark, Vercel, Netlify, GitHub Pages) serve HTML or 404 for /api/*
      return { hitBackend: false };
    }

    const data = (await res.json()) as T & { error?: string };
    if (!res.ok) {
      throw new Error(data.error || "Request failed.");
    }
    return { hitBackend: true, data };
  } catch (err) {
    if (err instanceof TypeError) {
      return { hitBackend: false };
    }
    throw err;
  }
}

export interface PrepareOrderResponse {
  orderId: string;
  orderRef: string;
  customerUid: string;
  isGuest: boolean;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  mode: OrderMode;
  tableNumber: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "Simulated Paid" | "Pay at Counter";
  paymentReference: string;
  testMode: boolean;
  subtotal: number;
  charges: number;
  total: number;
  itemCount: number;
  itemsSummary: string;
  orderNote: string;
  estimatedPrepMinutes: number;
  verifiedItems: Array<{
    menuItemId: string;
    menuItemName: string;
    unitPrice: number;
    qty: number;
    spiceLevel: string;
    addons: string[];
    lineTotal: number;
    note: string;
  }>;
  serverSignature: string;
  deduplicated?: boolean;
}

async function prepareOrderClientFallback(payload: {
  idempotencyKey: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  mode: OrderMode;
  tableNumber?: string;
  paymentMethod: PaymentMethod;
  orderNote: string;
  items: Array<{
    menuItemId: string;
    qty: number;
    spiceLevel: string;
    addons: string[];
    note: string;
  }>;
}): Promise<PrepareOrderResponse> {
  if (payload.idempotencyKey) {
    const cached = clientOrderIdempotency.get(payload.idempotencyKey);
    if (cached) return { ...cached, deduplicated: true };
  }

  const customerName = payload.customerName.trim();
  const customerPhone = payload.customerPhone.trim();
  const customerEmail = payload.customerEmail.trim();
  const orderNote = payload.orderNote.trim().slice(0, 300);
  const tableNumber = (payload.tableNumber || "").trim().slice(0, 24);

  if (customerName.length < 2 || customerName.length > 100) {
    throw new Error("Please enter a valid customer name (2–100 characters).");
  }
  if (customerPhone.length < 7 || customerPhone.length > 32) {
    throw new Error("Please enter a valid mobile number.");
  }
  if ((payload.mode as string) === "Delivery" || (payload.mode as string) === "Home Delivery") {
    throw new Error(
      "Home delivery is not available in this initial release. Choose Takeaway or Dine-in.",
    );
  }
  if (payload.mode !== "Takeaway" && payload.mode !== "Dine-in") {
    throw new Error("Order mode must be Takeaway or Dine-in.");
  }
  if (
    payload.paymentMethod !== "UPI" &&
    payload.paymentMethod !== "Debit / Credit Card" &&
    payload.paymentMethod !== "Cash at Restaurant"
  ) {
    throw new Error("Unsupported payment method.");
  }
  if (!Array.isArray(payload.items) || payload.items.length === 0 || payload.items.length > 50) {
    throw new Error("Your cart must contain between 1 and 50 items.");
  }

  const [menuSnap, custSnap, settingsSnap] = await Promise.all([
    getDocs(collection(db, "menuItems")).catch(() => null),
    getDocs(collection(db, "customizations")).catch(() => null),
    getDoc(doc(db, "restaurantSettings", "main")).catch(() => null),
  ]);

  const firestoreMenu = menuSnap
    ? menuSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MenuItem, "id">) }))
    : [];
  const menuMap = new Map<string, MenuItem>();
  const isLegacy12Sample =
    firestoreMenu.length > 0 &&
    firestoreMenu.length <= 12 &&
    firestoreMenu.every((m) => m.isSample === true);
  if (firestoreMenu.length === 0 || isLegacy12Sample) {
    for (const item of SAMPLE_MENU_ITEMS) menuMap.set(item.id, item);
  }
  for (const item of firestoreMenu) menuMap.set(item.id, item);

  const custGroups =
    custSnap && !custSnap.empty
      ? custSnap.docs.map((d) => d.data() as CustomizationGroup)
      : SAMPLE_CUSTOMIZATIONS;
  const addonPriceMap = new Map<string, number>();
  for (const group of custGroups) {
    for (const opt of group.options || []) {
      addonPriceMap.set(opt.label, Math.max(0, Number(opt.priceDelta || 0)));
    }
  }

  const settings = settingsSnap?.exists()
    ? (settingsSnap.data() as RestaurantSettings)
    : DEFAULT_SETTINGS;

  let subtotal = 0;
  let itemCount = 0;
  const verifiedItems: PrepareOrderResponse["verifiedItems"] = [];

  for (const raw of payload.items) {
    if (!raw.menuItemId) throw new Error("Invalid menu item ID.");
    const qty = Number(raw.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
      throw new Error("Item quantity must be an integer between 1 and 50.");
    }
    const menuDoc = menuMap.get(raw.menuItemId);
    if (!menuDoc) throw new Error(`Menu item "${raw.menuItemId}" not found.`);
    if (!menuDoc.isAvailable) {
      throw new Error(`"${menuDoc.name}" is currently unavailable and cannot be ordered.`);
    }

    const addons = Array.isArray(raw.addons) ? raw.addons.slice(0, 10) : [];
    const addonDelta = addons.reduce((acc, label) => acc + (addonPriceMap.get(label) || 0), 0);
    const unitPrice = Number((Number(menuDoc.price) + addonDelta).toFixed(2));
    const lineTotal = Number((unitPrice * qty).toFixed(2));
    const spiceLevel = raw.spiceLevel?.trim().slice(0, 32) || "Medium";
    const note = raw.note?.trim().slice(0, 240) || "";

    subtotal += lineTotal;
    itemCount += qty;
    verifiedItems.push({
      menuItemId: raw.menuItemId,
      menuItemName: menuDoc.name,
      unitPrice,
      qty,
      spiceLevel,
      addons,
      lineTotal,
      note,
    });
  }

  const charges = settings.applicableChargesConfigured
    ? Number(((subtotal * Number(settings.applicableChargesRate || 0)) / 100).toFixed(2))
    : 0;
  const total = Number((subtotal + charges).toFixed(2));

  const orderId = `ord_${Date.now().toString(36)}_${randomHex(3)}`;
  const numericSuffix = Math.floor(1050 + (Date.now() % 8900));
  const orderRef = `DE-${numericSuffix}`;
  const itemsSummary = verifiedItems
    .map((i) => `${i.qty}× ${i.menuItemName}`)
    .join(", ")
    .slice(0, 390);
  const paymentStatus =
    payload.paymentMethod === "Cash at Restaurant" ? "Pay at Counter" : "Simulated Paid";
  const paymentReference =
    payload.paymentMethod === "UPI"
      ? `SIM-UPI-${randomHex(4).toUpperCase()}`
      : payload.paymentMethod === "Debit / Credit Card"
        ? `SIM-CARD-${randomHex(4).toUpperCase()}`
        : `CASH-${orderRef}`;

  const result: PrepareOrderResponse = {
    orderId,
    orderRef,
    customerUid: auth.currentUser?.uid || "",
    isGuest: !auth.currentUser,
    customerName,
    customerPhone,
    customerEmail,
    mode: payload.mode,
    tableNumber,
    paymentMethod: payload.paymentMethod,
    paymentStatus,
    paymentReference,
    testMode: true,
    subtotal,
    charges,
    total,
    itemCount,
    itemsSummary,
    orderNote,
    estimatedPrepMinutes: 25,
    verifiedItems,
    serverSignature: `static-demo-${randomHex(12)}`,
  };

  if (payload.idempotencyKey) {
    clientOrderIdempotency.set(payload.idempotencyKey, result);
  }
  return result;
}

export async function prepareOrderOnServer(payload: {
  idempotencyKey: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  mode: OrderMode;
  tableNumber?: string;
  paymentMethod: PaymentMethod;
  orderNote: string;
  items: Array<{
    menuItemId: string;
    qty: number;
    spiceLevel: string;
    addons: string[];
    note: string;
  }>;
}): Promise<PrepareOrderResponse> {
  const headers = await getAuthHeaders();
  const attempt = await tryPostJson<PrepareOrderResponse>("/api/orders/prepare", payload, headers);
  if (attempt.hitBackend) {
    return attempt.data;
  }
  return prepareOrderClientFallback(payload);
}

export async function simulatePaymentOnServer(method: PaymentMethod, amount: number) {
  const attempt = await tryPostJson<{
    testMode: boolean;
    notice: string;
    status: "Simulated Paid" | "Pay at Counter";
    referenceCode: string;
  }>(
    "/api/payments/simulate",
    { method, amount },
    { "Content-Type": "application/json" },
  );
  if (attempt.hitBackend) {
    return attempt.data;
  }
  const prefix =
    method === "UPI" ? "SIM-UPI" : method === "Debit / Credit Card" ? "SIM-CARD" : "CASH-COUNTER";
  return {
    testMode: true,
    notice: "Simulated payment test mode only. No real financial transaction occurred.",
    status: (method === "Cash at Restaurant" ? "Pay at Counter" : "Simulated Paid") as
      | "Simulated Paid"
      | "Pay at Counter",
    referenceCode: `${prefix}-${randomHex(4).toUpperCase()}`,
  };
}

export interface FloorTableStatus {
  id: string;
  tableCode: string;
  label: string;
  capacity: number;
  capacityConfigured: boolean;
  zone: string;
  active: boolean;
  isBooked: boolean;
  tooSmall: boolean;
  selectable: boolean;
}

export interface AvailabilityResponse {
  date: string;
  timeSlot: string;
  partySize: number;
  durationMinutes: number;
  gracePeriodMinutes: number;
  availableTables: Array<{
    id: string;
    tableCode: string;
    label: string;
    capacity: number;
    capacityConfigured: boolean;
    zone: string;
  }>;
  allTables: FloorTableStatus[];
  recommendedTable: {
    id: string;
    tableCode: string;
    label: string;
    capacity: number;
    capacityConfigured: boolean;
    zone: string;
  } | null;
  slotAvailability: Array<{ slot: string; availableCount: number }>;
}

async function checkReservationAvailabilityClientFallback(payload: {
  date: string;
  timeSlot: string;
  partySize: number;
}): Promise<AvailabilityResponse> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(payload.date)) {
    throw new Error("Invalid reservation date (expected YYYY-MM-DD).");
  }
  const size = Number(payload.partySize);
  if (!Number.isInteger(size) || size < 1 || size > 30) {
    throw new Error("Party size must be between 1 and 30 guests.");
  }

  const [tablesSnap, locksSnap] = await Promise.all([
    getDocs(collection(db, "restaurantTables")).catch(() => null),
    getDocs(
      query(collection(db, "reservationLocks"), where("date", "==", payload.date)),
    ).catch(() => null),
  ]);

  const tables: RestaurantTable[] =
    tablesSnap && !tablesSnap.empty
      ? tablesSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<RestaurantTable, "id">) }))
      : SAMPLE_TABLES;

  const activeTables = tables
    .filter((t) => t.active === true)
    .sort((a, b) => Number(a.capacity || 4) - Number(b.capacity || 4));

  const lockedByTable = new Map<string, Set<string>>();
  if (locksSnap) {
    for (const d of locksSnap.docs) {
      const lock = d.data() as { tableId?: string; blockSlot?: string; status?: string };
      if (lock.status !== "Active" || !lock.tableId || !lock.blockSlot) continue;
      if (!lockedByTable.has(lock.tableId)) lockedByTable.set(lock.tableId, new Set());
      lockedByTable.get(lock.tableId)!.add(lock.blockSlot);
    }
  }

  const isTableFreeForSlot = (tableId: string, slot: string) => {
    const blocks = get90MinBlocksLocal(slot);
    if (blocks.length === 0) return false;
    const locked = lockedByTable.get(tableId);
    if (!locked) return true;
    return blocks.every((b) => !locked.has(b));
  };

  const slotAvailability = SLOT_ORDER.map((slot) => ({
    slot,
    availableCount: activeTables.filter(
      (t) => Number(t.capacity || 4) >= size && isTableFreeForSlot(t.id, slot),
    ).length,
  }));

  const requestedSlot = /^\d{2}-\d{2}$/.test(payload.timeSlot) ? payload.timeSlot : "19-30";

  const allTables: FloorTableStatus[] = [...tables]
    .sort((a, b) =>
      String(a.tableCode || a.id).localeCompare(String(b.tableCode || b.id), undefined, {
        numeric: true,
      }),
    )
    .map((t) => {
      const capacity = Number(t.capacity || 4);
      const active = t.active === true;
      const isBooked = !isTableFreeForSlot(t.id, requestedSlot);
      const tooSmall = capacity < size;
      return {
        id: t.id,
        tableCode: t.tableCode,
        label: t.label,
        capacity,
        capacityConfigured: Boolean(t.capacityConfigured),
        zone: String(t.zone || "Main Dining"),
        active,
        isBooked,
        tooSmall,
        selectable: active && !isBooked && !tooSmall,
      };
    });

  const availableTables = activeTables
    .filter((t) => Number(t.capacity || 4) >= size && isTableFreeForSlot(t.id, requestedSlot))
    .map((t) => ({
      id: t.id,
      tableCode: t.tableCode,
      label: t.label,
      capacity: Number(t.capacity || 4),
      capacityConfigured: Boolean(t.capacityConfigured),
      zone: String(t.zone || "Main Dining"),
    }));

  return {
    date: payload.date,
    timeSlot: requestedSlot,
    partySize: size,
    durationMinutes: 90,
    gracePeriodMinutes: 15,
    availableTables,
    allTables,
    recommendedTable: availableTables[0] || null,
    slotAvailability,
  };
}

export async function checkReservationAvailability(payload: {
  date: string;
  timeSlot: string;
  partySize: number;
}): Promise<AvailabilityResponse> {
  const attempt = await tryPostJson<AvailabilityResponse>(
    "/api/reservations/check-availability",
    payload,
    { "Content-Type": "application/json" },
  );
  if (attempt.hitBackend) {
    return attempt.data;
  }
  return checkReservationAvailabilityClientFallback(payload);
}

export async function verifySessionOnServer() {
  const headers = await getAuthHeaders();
  try {
    const res = await fetch("/api/auth/verify-session", {
      method: "POST",
      headers,
    });
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return auth.currentUser
        ? {
            verified: true,
            uid: auth.currentUser.uid,
            email: auth.currentUser.email || null,
          }
        : null;
    }
    if (!res.ok) return null;
    return (await res.json()) as { verified: boolean; uid: string; email: string | null };
  } catch {
    return auth.currentUser
      ? {
          verified: true,
          uid: auth.currentUser.uid,
          email: auth.currentUser.email || null,
        }
      : null;
  }
}
