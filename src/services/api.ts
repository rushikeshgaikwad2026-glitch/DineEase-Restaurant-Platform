import { auth } from "../firebase";
import type { OrderMode, PaymentMethod } from "../types";

async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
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
  const res = await fetch("/api/orders/prepare", {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as PrepareOrderResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Order validation failed.");
  }
  return data;
}

export async function simulatePaymentOnServer(method: PaymentMethod, amount: number) {
  const res = await fetch("/api/payments/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ method, amount }),
  });
  const data = (await res.json()) as {
    testMode: boolean;
    notice: string;
    status: "Simulated Paid" | "Pay at Counter";
    referenceCode: string;
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || "Payment simulation failed.");
  }
  return data;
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

export async function checkReservationAvailability(payload: {
  date: string;
  timeSlot: string;
  partySize: number;
}): Promise<AvailabilityResponse> {
  const res = await fetch("/api/reservations/check-availability", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as AvailabilityResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Failed to check table availability.");
  }
  return data;
}

export async function verifySessionOnServer() {
  const headers = await getAuthHeaders();
  const res = await fetch("/api/auth/verify-session", {
    method: "POST",
    headers,
  });
  if (!res.ok) return null;
  return (await res.json()) as { verified: boolean; uid: string; email: string | null };
}
