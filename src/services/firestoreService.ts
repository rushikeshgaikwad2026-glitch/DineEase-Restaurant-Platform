import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  deleteDoc,
  type Unsubscribe,
} from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import { auth, db, googleProvider, handleFirestoreError, OperationType } from "../firebase";
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  type ActivityLogRecord,
  type AuthSession,
  type CustomerRecord,
  type CustomizationGroup,
  type MenuCategory,
  type MenuItem,
  type NotificationRecord,
  type OrderItemRecord,
  type OrderRecord,
  type OrderStatus,
  type OrderTrackingPublic,
  type PaymentRecord,
  type ReservationRecord,
  type ReservationStatus,
  type RestaurantSettings,
  type RestaurantTable,
  type StaffInvite,
  type StaffMember,
  type StaffRole,
  type UserRole,
  VALIDATION_LIMITS,
} from "../types";
import {
  DEFAULT_SETTINGS,
  RESERVATION_SLOTS,
  SAMPLE_CATEGORIES,
  SAMPLE_CUSTOMIZATIONS,
  SAMPLE_MENU_ITEMS,
  SAMPLE_TABLES,
} from "../data/seedData";
import type { PrepareOrderResponse } from "./api";

export function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function get90MinBlocks(startSlot: string): string[] {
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

export function getSlotLabel(slot: string): string {
  const found = RESERVATION_SLOTS.find((s) => s.slot === slot);
  if (found) return found.label;
  const [hh, mm] = slot.split("-").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return slot;
  const suffix = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${suffix}`;
}

export function formatTimestamp(ts: unknown): string {
  if (!ts) return "Just now";
  if (typeof ts === "string") {
    const d = new Date(ts);
    return Number.isNaN(d.getTime()) ? ts : d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  }
  if (typeof ts === "object" && ts !== null && "toDate" in ts && typeof (ts as { toDate: () => Date }).toDate === "function") {
    return (ts as { toDate: () => Date }).toDate().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }
  return "Just now";
}

export function toMillis(ts: unknown): number {
  if (!ts) return 0;
  if (typeof ts === "string") {
    const t = Date.parse(ts);
    return Number.isNaN(t) ? 0 : t;
  }
  if (typeof ts === "object" && ts !== null && "toMillis" in ts && typeof (ts as { toMillis: () => number }).toMillis === "function") {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return 0;
}

// =============================================================================
// Authentication & RBAC Session Resolution
// =============================================================================

export async function signInWithGooglePopup(): Promise<FirebaseUser> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signInWithEmailPassword(email: string, password: string): Promise<FirebaseUser> {
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  return result.user;
}

export async function registerCustomerWithEmailPassword(
  fullName: string,
  phone: string,
  email: string,
  password: string,
): Promise<FirebaseUser> {
  const cleanName = fullName.trim().slice(0, VALIDATION_LIMITS.nameMax);
  const cleanPhone = phone.trim().slice(0, VALIDATION_LIMITS.phoneMax);
  const cleanEmail = email.trim().toLowerCase().slice(0, VALIDATION_LIMITS.emailMax);

  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  await updateProfile(cred.user, { displayName: cleanName });
  try {
    await sendEmailVerification(cred.user);
  } catch {
    // Non-fatal if verification email cannot be dispatched in preview
  }

  // Create customer user records (strictly locked to role='Customer')
  const batch = writeBatch(db);
  batch.set(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    displayName: cleanName,
    role: "Customer",
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, "users", cred.user.uid, "private", "info"), {
    uid: cred.user.uid,
    email: cleanEmail,
    phone: cleanPhone,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, "customers", cred.user.uid), {
    id: cred.user.uid,
    uid: cred.user.uid,
    fullName: cleanName,
    phone: cleanPhone,
    email: cleanEmail,
    totalOrders: 0,
    totalReservations: 0,
    isSample: false,
    lastActivityAt: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${cred.user.uid}`);
  }

  return cred.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function resolveAuthSession(fbUser: FirebaseUser): Promise<AuthSession> {
  const uid = fbUser.uid;
  const email = (fbUser.email || "").toLowerCase();
  const displayName = fbUser.displayName || (email ? email.split("@")[0] : "Guest User");
  const isBootstrapped = email === BOOTSTRAPPED_ADMIN_EMAIL && fbUser.emailVerified;

  // 1. Check existing staff record
  let staffProfile: StaffMember | null = null;
  try {
    const staffSnap = await getDoc(doc(db, "staff", uid));
    if (staffSnap.exists()) {
      staffProfile = staffSnap.data() as StaffMember;
    }
  } catch {
    // User might not have a staff doc (customers won't)
  }

  // 2. If bootstrapped owner email doesn't have staff/{uid} yet, provision Administrator record
  if (!staffProfile && isBootstrapped) {
    const adminStaff: Omit<StaffMember, "createdAt" | "updatedAt"> = {
      uid,
      fullName: displayName || "Restaurant Administrator",
      email,
      role: "Administrator",
      active: true,
      isSample: false,
    };
    try {
      await setDoc(doc(db, "staff", uid), {
        ...adminStaff,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      staffProfile = adminStaff;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `staff/${uid}`);
    }
  }

  // 3. If verified email has an active admin-provisioned invite, claim staff role atomically
  if (!staffProfile && fbUser.emailVerified && email) {
    try {
      const inviteSnap = await getDoc(doc(db, "staffInvites", email));
      if (inviteSnap.exists()) {
        const invite = inviteSnap.data() as StaffInvite;
        if (invite.active) {
          const claimedStaff: Omit<StaffMember, "createdAt" | "updatedAt"> = {
            uid,
            fullName: invite.fullName || displayName,
            email,
            role: invite.role,
            active: true,
            isSample: false,
          };
          await setDoc(doc(db, "staff", uid), {
            ...claimedStaff,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          staffProfile = claimedStaff;
        }
      }
    } catch {
      // No active invite for this user
    }
  }

  const effectiveRole: UserRole =
    staffProfile && staffProfile.active ? staffProfile.role : "Customer";

  // 4. Ensure /users/{uid} exists
  try {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
      const batch = writeBatch(db);
      batch.set(userRef, {
        uid,
        displayName,
        role: isBootstrapped ? "Administrator" : "Customer",
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, "users", uid, "private", "info"), {
        uid,
        email,
        phone: "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    }
  } catch {
    // Keep session resilient if user doc already exists or is restricted
  }

  // 5. Fetch/create customer profile for non-staff or dual-use customers
  let customerProfile: CustomerRecord | null = null;
  try {
    const custSnap = await getDoc(doc(db, "customers", uid));
    if (custSnap.exists()) {
      customerProfile = custSnap.data() as CustomerRecord;
    }
  } catch {
    // Optional
  }

  return {
    uid,
    email,
    emailVerified: fbUser.emailVerified,
    displayName,
    role: effectiveRole,
    staffProfile,
    customerProfile,
  };
}

// =============================================================================
// Public Menu, Tables & Settings Subscriptions
// =============================================================================

export function subscribeMenuCategories(onData: (items: MenuCategory[]) => void): Unsubscribe {
  const q = query(collection(db, "menuCategories"), orderBy("sortOrder", "asc"));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() } as MenuCategory)));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "menuCategories"),
  );
}

export function subscribeMenuItems(onData: (items: MenuItem[]) => void): Unsubscribe {
  const q = query(collection(db, "menuItems"));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() } as MenuItem)));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "menuItems"),
  );
}

export function subscribeCustomizations(onData: (items: CustomizationGroup[]) => void): Unsubscribe {
  const q = query(collection(db, "customizations"));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() } as CustomizationGroup)));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "customizations"),
  );
}

export function subscribeTables(onData: (tables: RestaurantTable[]) => void): Unsubscribe {
  const q = query(collection(db, "restaurantTables"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() } as RestaurantTable))
        .sort((a, b) => a.tableCode.localeCompare(b.tableCode));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "restaurantTables"),
  );
}

export function subscribeReservationLocksForDate(
  date: string,
  onUpdate: () => void,
): Unsubscribe {
  const q = query(collection(db, "reservationLocks"), where("date", "==", date));
  return onSnapshot(
    q,
    () => {
      onUpdate();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "reservationLocks"),
  );
}

export function subscribeSettings(onData: (settings: RestaurantSettings) => void): Unsubscribe {
  return onSnapshot(
    doc(db, "restaurantSettings", "main"),
    (snap) => {
      if (snap.exists()) {
        onData(snap.data() as RestaurantSettings);
      } else {
        onData(DEFAULT_SETTINGS);
      }
    },
    (err) => handleFirestoreError(err, OperationType.GET, "restaurantSettings/main"),
  );
}

// =============================================================================
// Customer Ordering & Tracking
// =============================================================================

export async function persistVerifiedOrder(
  prepared: PrepareOrderResponse,
  items: Array<{
    menuItemId: string;
    menuItemName: string;
    unitPrice: number;
    qty: number;
    spiceLevel: string;
    addons: string[];
    lineTotal: number;
    note: string;
  }>,
): Promise<void> {
  const batch = writeBatch(db);
  const uid = auth.currentUser?.uid || "";
  const isGuest = !auth.currentUser;

  const orderDoc: Record<string, unknown> = {
    id: prepared.orderId,
    orderRef: prepared.orderRef,
    customerUid: uid,
    customerName: prepared.customerName.slice(0, VALIDATION_LIMITS.nameMax),
    customerPhone: prepared.customerPhone.slice(0, VALIDATION_LIMITS.phoneMax),
    customerEmail: prepared.customerEmail.slice(0, VALIDATION_LIMITS.emailMax),
    mode: prepared.mode,
    tableNumber: (prepared.tableNumber || "").slice(0, 24),
    status: "Placed",
    paymentMethod: prepared.paymentMethod,
    paymentStatus: prepared.paymentStatus,
    subtotal: prepared.subtotal,
    charges: prepared.charges,
    total: prepared.total,
    itemCount: prepared.itemCount,
    itemsSummary: prepared.itemsSummary,
    orderNote: prepared.orderNote.slice(0, VALIDATION_LIMITS.noteMax),
    estimatedPrepMinutes: prepared.estimatedPrepMinutes,
    cancellationStatus: "None",
    isGuest,
    isSample: false,
    serverSignature: prepared.serverSignature,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  batch.set(doc(db, "orders", prepared.orderId), orderDoc);

  // Order line items
  items.forEach((item, idx) => {
    const itemId = `${prepared.orderId}_item_${idx + 1}`;
    batch.set(doc(db, "orderItems", itemId), {
      id: itemId,
      orderId: prepared.orderId,
      customerUid: uid,
      menuItemId: item.menuItemId,
      menuItemName: item.menuItemName.slice(0, VALIDATION_LIMITS.nameMax),
      unitPrice: item.unitPrice,
      qty: item.qty,
      spiceLevel: item.spiceLevel.slice(0, 32),
      addons: item.addons.slice(0, 10),
      lineTotal: item.lineTotal,
      note: item.note.slice(0, 240),
      createdAt: serverTimestamp(),
    });
  });

  // PII-free public tracking projection
  batch.set(doc(db, "orderTracking", prepared.orderRef), {
    orderRef: prepared.orderRef,
    orderId: prepared.orderId,
    mode: prepared.mode,
    status: "Placed",
    cancellationStatus: "None",
    estimatedPrepMinutes: prepared.estimatedPrepMinutes,
    itemCount: prepared.itemCount,
    itemsSummary: prepared.itemsSummary,
    total: prepared.total,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  // Simulated Payment record (TEST_MODE)
  const paymentId = `pay_${prepared.orderId}`;
  batch.set(doc(db, "payments", paymentId), {
    id: paymentId,
    orderId: prepared.orderId,
    orderRef: prepared.orderRef,
    customerUid: uid,
    method: prepared.paymentMethod,
    amount: prepared.total,
    status: prepared.paymentStatus,
    testMode: true,
    referenceCode: prepared.paymentReference,
    isSample: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  // Staff notification
  const notifId = makeId("notif");
  batch.set(doc(db, "notifications", notifId), {
    id: notifId,
    recipientUid: "",
    recipientRole: "Staff",
    type: "order",
    title: `New ${prepared.mode} order #${prepared.orderRef}`,
    message: `${prepared.customerName} placed an order (${prepared.itemsSummary}) for ₹${prepared.total}. Confirmation required.`,
    relatedId: prepared.orderId,
    read: false,
    createdAt: serverTimestamp(),
  });

  // Activity log
  const logId = makeId("log");
  batch.set(doc(db, "activityLogs", logId), {
    id: logId,
    actorUid: uid,
    actorName: prepared.customerName.slice(0, VALIDATION_LIMITS.nameMax),
    actorRole: isGuest ? "Guest" : "Customer",
    action: `Order #${prepared.orderRef} placed (${prepared.mode})`,
    entityType: "order",
    entityId: prepared.orderId,
    details: `${prepared.itemCount} items · ₹${prepared.total} · ${prepared.paymentMethod} (Test Mode)`,
    createdAt: serverTimestamp(),
  });

  // Customer CRM record (create if guest or new user, update if existing authenticated customer)
  if (isGuest) {
    const custId = makeId("guest");
    batch.set(doc(db, "customers", custId), {
      id: custId,
      uid: "",
      fullName: prepared.customerName.slice(0, VALIDATION_LIMITS.nameMax),
      phone: prepared.customerPhone.slice(0, VALIDATION_LIMITS.phoneMax),
      email: prepared.customerEmail.slice(0, VALIDATION_LIMITS.emailMax),
      totalOrders: 1,
      totalReservations: 0,
      isSample: false,
      lastActivityAt: serverTimestamp(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    const custRef = doc(db, "customers", uid);
    const existingCust = await getDoc(custRef);
    if (!existingCust.exists()) {
      batch.set(custRef, {
        id: uid,
        uid,
        fullName: prepared.customerName.slice(0, VALIDATION_LIMITS.nameMax),
        phone: prepared.customerPhone.slice(0, VALIDATION_LIMITS.phoneMax),
        email: prepared.customerEmail.slice(0, VALIDATION_LIMITS.emailMax),
        totalOrders: 1,
        totalReservations: 0,
        isSample: false,
        lastActivityAt: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const prev = existingCust.data() as CustomerRecord;
      batch.update(custRef, {
        fullName: prepared.customerName.slice(0, VALIDATION_LIMITS.nameMax),
        phone: prepared.customerPhone.slice(0, VALIDATION_LIMITS.phoneMax),
        email: prepared.customerEmail.slice(0, VALIDATION_LIMITS.emailMax),
        totalOrders: (prev.totalOrders || 0) + 1,
        lastActivityAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  }

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `orders/${prepared.orderId}`);
  }
}

export function subscribePublicOrderTracking(
  orderRef: string,
  onData: (tracking: OrderTrackingPublic | null) => void,
): Unsubscribe {
  const cleanRef = orderRef.replace(/^#/, "").trim();
  return onSnapshot(
    doc(db, "orderTracking", cleanRef),
    (snap) => {
      onData(snap.exists() ? (snap.data() as OrderTrackingPublic) : null);
    },
    (err) => handleFirestoreError(err, OperationType.GET, `orderTracking/${cleanRef}`),
  );
}

export function subscribeCustomerOrders(
  uid: string,
  onData: (orders: OrderRecord[]) => void,
): Unsubscribe {
  const q = query(collection(db, "orders"), where("customerUid", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as OrderRecord)
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "orders"),
  );
}

export async function getOrderItemsForOrder(
  orderId: string,
  customerUid?: string,
): Promise<OrderItemRecord[]> {
  try {
    if (customerUid) {
      const q = query(collection(db, "orderItems"), where("customerUid", "==", customerUid));
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => d.data() as OrderItemRecord)
        .filter((item) => item.orderId === orderId);
    }
    const q = query(collection(db, "orderItems"), where("orderId", "==", orderId));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as OrderItemRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `orderItems?orderId=${orderId}`);
  }
}

export async function requestOrderCancellation(
  order: OrderRecord,
  reason: string,
): Promise<void> {
  const cleanReason = reason.trim().slice(0, VALIDATION_LIMITS.reasonMax) || "Customer requested cancellation";
  const batch = writeBatch(db);
  batch.update(doc(db, "orders", order.id), {
    cancellationStatus: "Requested",
    cancellationReason: cleanReason,
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(db, "orderTracking", order.orderRef), {
    cancellationStatus: "Requested",
    updatedAt: serverTimestamp(),
  });
  const notifId = makeId("notif");
  batch.set(doc(db, "notifications", notifId), {
    id: notifId,
    recipientUid: "",
    recipientRole: "Staff",
    type: "order",
    title: `Cancellation requested for #${order.orderRef}`,
    message: `${order.customerName} requested cancellation: ${cleanReason}`,
    relatedId: order.id,
    read: false,
    createdAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
  }
}

// =============================================================================
// Staff & Kitchen Order Operations
// =============================================================================

export function subscribeAllOrders(onData: (orders: OrderRecord[]) => void): Unsubscribe {
  const q = query(collection(db, "orders"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as OrderRecord)
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "orders"),
  );
}

export function subscribeAllPayments(onData: (payments: PaymentRecord[]) => void): Unsubscribe {
  const q = query(collection(db, "payments"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as PaymentRecord)
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "payments"),
  );
}

export async function staffUpdateOrderStatus(
  order: OrderRecord,
  newStatus: OrderStatus,
  actor: { uid: string; name: string; role: string },
  extra?: { estimatedPrepMinutes?: number; cancellationStatus?: "Approved" | "Rejected"; paymentStatus?: OrderRecord["paymentStatus"] },
): Promise<void> {
  const batch = writeBatch(db);
  const nowIso = new Date().toISOString();

  const updates: Record<string, unknown> = {
    status: newStatus,
    updatedAt: serverTimestamp(),
  };
  const trackingUpdates: Record<string, unknown> = {
    status: newStatus,
    updatedAt: serverTimestamp(),
  };

  if (newStatus === "Confirmed") {
    updates.confirmedBy = actor.name;
    updates.confirmedAt = nowIso;
    trackingUpdates.confirmedAt = nowIso;
    if (extra?.estimatedPrepMinutes) {
      updates.estimatedPrepMinutes = extra.estimatedPrepMinutes;
      trackingUpdates.estimatedPrepMinutes = extra.estimatedPrepMinutes;
    }
  } else if (newStatus === "Preparing") {
    updates.preparingAt = nowIso;
    trackingUpdates.preparingAt = nowIso;
  } else if (newStatus === "Ready for Pickup") {
    updates.readyAt = nowIso;
    trackingUpdates.readyAt = nowIso;
  } else if (newStatus === "Completed") {
    updates.completedAt = nowIso;
    trackingUpdates.completedAt = nowIso;
    if (order.paymentMethod === "Cash at Restaurant") {
      updates.paymentStatus = "Simulated Paid";
      batch.update(doc(db, "payments", `pay_${order.id}`), {
        status: "Simulated Paid",
        updatedAt: serverTimestamp(),
      });
    }
  }

  if (extra?.cancellationStatus) {
    updates.cancellationStatus = extra.cancellationStatus;
    trackingUpdates.cancellationStatus = extra.cancellationStatus;
  }
  if (extra?.paymentStatus) {
    updates.paymentStatus = extra.paymentStatus;
  }

  batch.update(doc(db, "orders", order.id), updates);
  batch.update(doc(db, "orderTracking", order.orderRef), trackingUpdates);

  if (newStatus === "Confirmed") {
    const kNotif = makeId("notif");
    batch.set(doc(db, "notifications", kNotif), {
      id: kNotif,
      recipientUid: "",
      recipientRole: "Kitchen",
      type: "kitchen",
      title: `Order #${order.orderRef} confirmed for kitchen`,
      message: `${order.itemsSummary} (${order.mode})`,
      relatedId: order.id,
      read: false,
      createdAt: serverTimestamp(),
    });
  }

  const logId = makeId("log");
  batch.set(doc(db, "activityLogs", logId), {
    id: logId,
    actorUid: actor.uid,
    actorName: actor.name,
    actorRole: actor.role,
    action: `Order #${order.orderRef} updated to ${newStatus}`,
    entityType: "order",
    entityId: order.id,
    details: extra?.cancellationStatus ? `Cancellation ${extra.cancellationStatus}` : `Mode: ${order.mode}`,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
  }
}

export async function kitchenAdvanceOrder(
  order: OrderRecord,
  nextStatus: "Preparing" | "Ready for Pickup" | "Completed",
  actor: { uid: string; name: string; role: string },
): Promise<void> {
  if (!["Confirmed", "Preparing", "Ready for Pickup"].includes(order.status)) {
    throw new Error("Only staff-confirmed orders can be processed in the kitchen.");
  }
  const batch = writeBatch(db);
  const nowIso = new Date().toISOString();
  const field =
    nextStatus === "Preparing"
      ? "preparingAt"
      : nextStatus === "Ready for Pickup"
        ? "readyAt"
        : "completedAt";

  batch.update(doc(db, "orders", order.id), {
    status: nextStatus,
    [field]: nowIso,
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(db, "orderTracking", order.orderRef), {
    status: nextStatus,
    [field]: nowIso,
    updatedAt: serverTimestamp(),
  });

  const logId = makeId("log");
  batch.set(doc(db, "activityLogs", logId), {
    id: logId,
    actorUid: actor.uid,
    actorName: actor.name,
    actorRole: actor.role,
    action: `Kitchen marked #${order.orderRef} as ${nextStatus}`,
    entityType: "order",
    entityId: order.id,
    details: order.itemsSummary,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
  }
}

// =============================================================================
// Concurrency-Safe Reservations (Transactions + 90-Min Slot Locks)
// =============================================================================

export function subscribeCustomerReservations(
  uid: string,
  onData: (reservations: ReservationRecord[]) => void,
): Unsubscribe {
  const q = query(collection(db, "reservations"), where("customerUid", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as ReservationRecord)
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "reservations"),
  );
}

export function subscribeAllReservations(
  onData: (reservations: ReservationRecord[]) => void,
): Unsubscribe {
  const q = query(collection(db, "reservations"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as ReservationRecord)
        .sort((a, b) => `${b.date} ${b.timeSlot}`.localeCompare(`${a.date} ${a.timeSlot}`));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "reservations"),
  );
}

export async function createAtomicReservation(input: {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  date: string;
  timeSlot: string;
  partySize: number;
  tableId: string;
  tableCode: string;
  specialRequests: string;
  initialStatus?: "Pending" | "Confirmed";
}): Promise<ReservationRecord> {
  const uid = auth.currentUser?.uid || "";
  const isGuest = !auth.currentUser;
  const resId = makeId("res");
  const reservationRef = `RS-${Math.floor(2840 + (Date.now() % 7000))}`;
  const blocks = get90MinBlocks(input.timeSlot);
  if (blocks.length !== 3) {
    throw new Error("Invalid reservation time slot.");
  }

  const timeLabel = getSlotLabel(input.timeSlot);
  const status: ReservationStatus = input.initialStatus || "Confirmed";

  try {
    await runTransaction(db, async (tx) => {
      const lockRefs = blocks.map((b) =>
        doc(db, "reservationLocks", `${input.tableId}_${input.date}_${b}`),
      );
      const lockSnaps = await Promise.all(lockRefs.map((r) => tx.get(r)));

      for (const snap of lockSnaps) {
        if (snap.exists() && snap.data().status === "Active") {
          throw new Error(
            `Table ${input.tableCode} is already reserved during ${timeLabel} (90-minute window). Please choose another table or time.`,
          );
        }
      }

      const resDoc = {
        id: resId,
        reservationRef,
        customerUid: uid,
        customerName: input.customerName.trim().slice(0, VALIDATION_LIMITS.nameMax),
        customerPhone: input.customerPhone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
        customerEmail: input.customerEmail.trim().slice(0, VALIDATION_LIMITS.emailMax),
        date: input.date,
        timeSlot: input.timeSlot,
        timeLabel,
        partySize: input.partySize,
        durationMinutes: 90,
        gracePeriodMinutes: 15,
        tableId: input.tableId,
        tableCode: input.tableCode,
        status,
        specialRequests: input.specialRequests.trim().slice(0, VALIDATION_LIMITS.noteMax),
        isGuest,
        isSample: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      tx.set(doc(db, "reservations", resId), resDoc);

      lockRefs.forEach((lockRef, idx) => {
        tx.set(lockRef, {
          id: lockRef.id,
          reservationId: resId,
          tableId: input.tableId,
          tableCode: input.tableCode,
          date: input.date,
          blockSlot: blocks[idx],
          status: "Active",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
    });

    // Best-effort notification & activity log
    const batch = writeBatch(db);
    const notifId = makeId("notif");
    batch.set(doc(db, "notifications", notifId), {
      id: notifId,
      recipientUid: "",
      recipientRole: "Staff",
      type: "reservation",
      title: `New reservation #${reservationRef}`,
      message: `${input.customerName} · ${input.partySize} guests on ${input.date} at ${timeLabel} (${input.tableCode})`,
      relatedId: resId,
      read: false,
      createdAt: serverTimestamp(),
    });
    const logId = makeId("log");
    batch.set(doc(db, "activityLogs", logId), {
      id: logId,
      actorUid: uid,
      actorName: input.customerName.trim().slice(0, VALIDATION_LIMITS.nameMax),
      actorRole: isGuest ? "Guest" : "Customer",
      action: `Reservation #${reservationRef} booked (${input.tableCode})`,
      entityType: "reservation",
      entityId: resId,
      details: `${input.date} ${timeLabel} · ${input.partySize} guests · 90 min`,
      createdAt: serverTimestamp(),
    });
    await batch.commit();

    return {
      id: resId,
      reservationRef,
      customerUid: uid,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      customerEmail: input.customerEmail,
      date: input.date,
      timeSlot: input.timeSlot,
      timeLabel,
      partySize: input.partySize,
      durationMinutes: 90,
      gracePeriodMinutes: 15,
      tableId: input.tableId,
      tableCode: input.tableCode,
      status,
      specialRequests: input.specialRequests,
      isGuest,
      isSample: false,
    };
  } catch (err) {
    if (err instanceof Error && err.message.includes("already reserved")) {
      throw err;
    }
    handleFirestoreError(err, OperationType.WRITE, `reservations/${resId}`);
  }
}

export function canCustomerModifyReservation(res: ReservationRecord): { allowed: boolean; reason?: string } {
  if (["Cancelled", "No-Show", "Completed", "Seated"].includes(res.status)) {
    return { allowed: false, reason: `Reservation is already ${res.status}.` };
  }
  const [hh, mm] = res.timeSlot.split("-").map(Number);
  const resDateTime = new Date(`${res.date}T${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:00`);
  const diffHours = (resDateTime.getTime() - Date.now()) / (1000 * 60 * 60);
  if (diffHours < 2) {
    return {
      allowed: false,
      reason: "Modifications and cancellations are allowed up to 2 hours before reservation time.",
    };
  }
  return { allowed: true };
}

export async function updateReservationStatusAndReleaseLocks(
  res: ReservationRecord,
  newStatus: ReservationStatus,
  actor: { uid: string; name: string; role: string },
  extraUpdates?: { partySize?: number; specialRequests?: string },
): Promise<void> {
  const shouldRelease = newStatus === "Cancelled" || newStatus === "No-Show" || newStatus === "Completed";
  const blocks = get90MinBlocks(res.timeSlot);

  try {
    await runTransaction(db, async (tx) => {
      const resRef = doc(db, "reservations", res.id);
      const lockRefs = blocks.map((b) =>
        doc(db, "reservationLocks", `${res.tableId}_${res.date}_${b}`),
      );
      if (shouldRelease) {
        const lockSnaps = await Promise.all(lockRefs.map((r) => tx.get(r)));
        tx.update(resRef, {
          status: newStatus,
          ...(extraUpdates?.partySize !== undefined ? { partySize: extraUpdates.partySize } : {}),
          ...(extraUpdates?.specialRequests !== undefined
            ? { specialRequests: extraUpdates.specialRequests }
            : {}),
          updatedAt: serverTimestamp(),
        });
        lockSnaps.forEach((snap, idx) => {
          if (snap.exists() && snap.data().reservationId === res.id) {
            tx.update(lockRefs[idx], {
              status: "Released",
              updatedAt: serverTimestamp(),
            });
          }
        });
      } else {
        tx.update(resRef, {
          status: newStatus,
          ...(extraUpdates?.partySize !== undefined ? { partySize: extraUpdates.partySize } : {}),
          ...(extraUpdates?.specialRequests !== undefined
            ? { specialRequests: extraUpdates.specialRequests }
            : {}),
          updatedAt: serverTimestamp(),
        });
      }
    });

    const logId = makeId("log");
    await setDoc(doc(db, "activityLogs", logId), {
      id: logId,
      actorUid: actor.uid,
      actorName: actor.name,
      actorRole: actor.role,
      action: `Reservation #${res.reservationRef} marked ${newStatus}`,
      entityType: "reservation",
      entityId: res.id,
      details: shouldRelease ? `Table ${res.tableCode} released` : `Table ${res.tableCode}`,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reservations/${res.id}`);
  }
}

// =============================================================================
// Menu, Tables, Staff, Settings, Activity & Customers Management
// =============================================================================

export async function saveMenuItem(item: Omit<MenuItem, "createdAt" | "updatedAt">, isNew: boolean): Promise<void> {
  try {
    const ref = doc(db, "menuItems", item.id);
    const snap = isNew ? null : await getDoc(ref);
    if (isNew || !snap?.exists()) {
      await setDoc(ref, {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        name: item.name,
        categoryId: item.categoryId,
        categoryName: item.categoryName,
        description: item.description,
        price: item.price,
        isVeg: item.isVeg,
        isAvailable: item.isAvailable,
        isPopular: Boolean(item.isPopular),
        imageUrl: item.imageUrl || "/assets/dineease-hero.png",
        imagePosition: item.imagePosition || "center center",
        customizationIds: item.customizationIds || [],
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, `menuItems/${item.id}`);
  }
}

export async function toggleMenuItemAvailability(item: MenuItem): Promise<void> {
  try {
    const ref = doc(db, "menuItems", item.id);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ...item,
        isAvailable: !item.isAvailable,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        isAvailable: !item.isAvailable,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `menuItems/${item.id}`);
  }
}

export async function saveMenuCategory(cat: Omit<MenuCategory, "createdAt" | "updatedAt">): Promise<void> {
  try {
    const ref = doc(db, "menuCategories", cat.id);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        name: cat.name,
        description: cat.description || "",
        sortOrder: cat.sortOrder,
        active: cat.active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...cat,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `menuCategories/${cat.id}`);
  }
}

export async function saveCustomization(group: Omit<CustomizationGroup, "createdAt" | "updatedAt">): Promise<void> {
  try {
    const ref = doc(db, "customizations", group.id);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        name: group.name,
        required: group.required,
        multiSelect: group.multiSelect,
        options: group.options,
        active: group.active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...group,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `customizations/${group.id}`);
  }
}

export async function saveRestaurantTable(table: Omit<RestaurantTable, "createdAt" | "updatedAt">): Promise<void> {
  try {
    const ref = doc(db, "restaurantTables", table.id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        label: table.label,
        capacity: table.capacity,
        capacityConfigured: table.capacityConfigured,
        zone: table.zone,
        active: table.active,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...table,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `restaurantTables/${table.id}`);
  }
}

export async function saveRestaurantSettings(
  settings: RestaurantSettings,
  actor: { uid: string; name: string; role: string },
): Promise<void> {
  try {
    await setDoc(doc(db, "restaurantSettings", "main"), {
      ...settings,
      homeDeliveryEnabled: false,
      reservationDurationMinutes: 90,
      reservationGraceMinutes: 15,
      reservationModifyCutoffHours: 2,
      reservationAdvancePaymentRequired: false,
      paymentTestMode: true,
      updatedAt: serverTimestamp(),
    });
    const logId = makeId("log");
    await setDoc(doc(db, "activityLogs", logId), {
      id: logId,
      actorUid: actor.uid,
      actorName: actor.name,
      actorRole: actor.role,
      action: "Updated restaurant configuration",
      entityType: "settings",
      entityId: "main",
      details: `Dine-in mode: ${settings.dineInMethod}`,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, "restaurantSettings/main");
  }
}

export function subscribeCustomers(onData: (customers: CustomerRecord[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, "customers"),
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as CustomerRecord)
        .sort((a, b) => toMillis(b.lastActivityAt) - toMillis(a.lastActivityAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "customers"),
  );
}

export function subscribeStaff(onData: (staff: StaffMember[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, "staff"),
    (snap) => {
      onData(snap.docs.map((d) => d.data() as StaffMember));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "staff"),
  );
}

export function subscribeStaffInvites(onData: (invites: StaffInvite[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, "staffInvites"),
    (snap) => {
      onData(snap.docs.map((d) => d.data() as StaffInvite));
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "staffInvites"),
  );
}

export function subscribeActivityLogs(onData: (logs: ActivityLogRecord[]) => void): Unsubscribe {
  return onSnapshot(
    collection(db, "activityLogs"),
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as ActivityLogRecord)
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "activityLogs"),
  );
}

export function subscribeNotifications(
  roleFilter: "Staff" | "Kitchen" | "Admin" | "Customer",
  uid: string | undefined,
  onData: (notifications: NotificationRecord[]) => void,
): Unsubscribe {
  const q =
    roleFilter === "Customer" && uid
      ? query(collection(db, "notifications"), where("recipientUid", "==", uid))
      : query(collection(db, "notifications"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as NotificationRecord)
        .filter((n) =>
          roleFilter === "Customer"
            ? n.recipientUid === uid
            : n.recipientRole === roleFilter || n.recipientRole === "All" || n.recipientRole === "Staff",
        )
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, "notifications"),
  );
}

export async function markNotificationRead(id: string): Promise<void> {
  try {
    await updateDoc(doc(db, "notifications", id), { read: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `notifications/${id}`);
  }
}

export async function createOrUpdateStaffInvite(
  input: { email: string; fullName: string; role: StaffRole; active: boolean },
  adminUid: string,
): Promise<void> {
  const emailLower = input.email.trim().toLowerCase();
  if (!VALIDATION_LIMITS.emailPattern.test(emailLower)) {
    throw new Error("Please enter a valid email address.");
  }
  try {
    const ref = doc(db, "staffInvites", emailLower);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        fullName: input.fullName.trim().slice(0, 100),
        role: input.role,
        active: input.active,
        invitedBy: adminUid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        email: emailLower,
        fullName: input.fullName.trim().slice(0, 100),
        role: input.role,
        active: input.active,
        invitedBy: adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    const logId = makeId("log");
    await setDoc(doc(db, "activityLogs", logId), {
      id: logId,
      actorUid: adminUid,
      actorName: "Administrator",
      actorRole: "Administrator",
      action: `Provisioned ${input.role} invite for ${emailLower}`,
      entityType: "staffInvite",
      entityId: emailLower,
      details: input.fullName,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `staffInvites/${emailLower}`);
  }
}

export async function updateStaffMemberRole(
  member: StaffMember,
  newRole: StaffRole,
  active: boolean,
  adminUid: string,
): Promise<void> {
  try {
    await updateDoc(doc(db, "staff", member.uid), {
      role: newRole,
      active,
      updatedAt: serverTimestamp(),
    });
    const logId = makeId("log");
    await setDoc(doc(db, "activityLogs", logId), {
      id: logId,
      actorUid: adminUid,
      actorName: "Administrator",
      actorRole: "Administrator",
      action: `Updated ${member.fullName} role to ${newRole} (${active ? "Active" : "Inactive"})`,
      entityType: "staff",
      entityId: member.uid,
      details: member.email,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `staff/${member.uid}`);
  }
}

export async function deleteStaffInvite(emailLower: string): Promise<void> {
  try {
    await deleteDoc(doc(db, "staffInvites", emailLower));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `staffInvites/${emailLower}`);
  }
}

// =============================================================================
// Idempotent Sample Dataset Seeder (Admin / Manager Triggered)
// =============================================================================

export async function seedSampleDatabase(actor: { uid: string; name: string; role: string }): Promise<{ seededCount: number }> {
  const batch = writeBatch(db);
  let count = 0;

  // 1. Settings
  const settingsSnap = await getDoc(doc(db, "restaurantSettings", "main"));
  if (!settingsSnap.exists()) {
    batch.set(doc(db, "restaurantSettings", "main"), {
      ...DEFAULT_SETTINGS,
      updatedAt: serverTimestamp(),
    });
    count++;
  }

  // 2. Categories (add any missing starter categories)
  const existingCats = await getDocs(collection(db, "menuCategories"));
  const existingCatIds = new Set(existingCats.docs.map((d) => d.id));
  for (const cat of SAMPLE_CATEGORIES) {
    if (!existingCatIds.has(cat.id)) {
      batch.set(doc(db, "menuCategories", cat.id), {
        ...cat,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count++;
    }
  }

  // 3. Customizations (add any missing starter customizations)
  const existingCusts = await getDocs(collection(db, "customizations"));
  const existingCustIds = new Set(existingCusts.docs.map((d) => d.id));
  for (const c of SAMPLE_CUSTOMIZATIONS) {
    if (!existingCustIds.has(c.id)) {
      batch.set(doc(db, "customizations", c.id), {
        ...c,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count++;
    }
  }

  // 4. Menu Items (add missing starter dishes & upgrade unedited sample imagery)
  const existingMenu = await getDocs(collection(db, "menuItems"));
  const existingMenuMap = new Map(existingMenu.docs.map((d) => [d.id, d.data() as MenuItem]));
  for (const item of SAMPLE_MENU_ITEMS) {
    const prev = existingMenuMap.get(item.id);
    if (!prev) {
      batch.set(doc(db, "menuItems", item.id), {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count++;
    } else if (
      prev.isSample === true &&
      (!prev.imageUrl || prev.imageUrl === "/assets/dineease-hero.png") &&
      item.imageUrl &&
      item.imageUrl !== prev.imageUrl
    ) {
      batch.update(doc(db, "menuItems", item.id), {
        imageUrl: item.imageUrl,
        imagePosition: item.imagePosition || "center center",
        isPopular: Boolean(item.isPopular),
        updatedAt: serverTimestamp(),
      });
      count++;
    }
  }

  // 5. 20 Configurable Tables
  const existingTables = await getDocs(collection(db, "restaurantTables"));
  if (existingTables.empty) {
    for (const t of SAMPLE_TABLES) {
      batch.set(doc(db, "restaurantTables", t.id), {
        ...t,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count++;
    }
  }

  // 6. Illustrative Sample Orders & Reservations (explicitly flagged isSample: true)
  const existingOrders = await getDocs(collection(db, "orders"));
  if (existingOrders.empty) {
    const sampleOrders: Array<Omit<OrderRecord, "createdAt" | "updatedAt">> = [
      {
        id: "sample_ord_1048",
        orderRef: "DE-1048",
        customerUid: "",
        customerName: "Aarav Mehta (Sample)",
        customerPhone: "+91 98220 34567",
        customerEmail: "aarav.sample@example.com",
        mode: "Takeaway",
        status: "Placed",
        paymentMethod: "UPI",
        paymentStatus: "Simulated Paid",
        subtotal: 330,
        charges: 0,
        total: 330,
        itemCount: 3,
        itemsSummary: "1× Paneer Butter Masala, 2× Butter Naan",
        orderNote: "Medium spice · No onion (Sample demonstration order)",
        estimatedPrepMinutes: 25,
        cancellationStatus: "None",
        isGuest: true,
        isSample: true,
      },
      {
        id: "sample_ord_1047",
        orderRef: "DE-1047",
        customerUid: "",
        customerName: "Nisha Rao (Sample)",
        customerPhone: "+91 97654 22310",
        customerEmail: "nisha.sample@example.com",
        mode: "Takeaway",
        status: "Preparing",
        paymentMethod: "Debit / Credit Card",
        paymentStatus: "Simulated Paid",
        subtotal: 480,
        charges: 0,
        total: 480,
        itemCount: 2,
        itemsSummary: "1× Hakka Noodles, 1× White Sauce Pasta",
        orderNote: "Extra vegetables in pasta",
        estimatedPrepMinutes: 25,
        cancellationStatus: "None",
        confirmedBy: actor.name,
        confirmedAt: new Date(Date.now() - 25 * 60000).toISOString(),
        preparingAt: new Date(Date.now() - 15 * 60000).toISOString(),
        isGuest: true,
        isSample: true,
      },
      {
        id: "sample_ord_1046",
        orderRef: "DE-1046",
        customerUid: "",
        customerName: "Rohan Shah (Sample)",
        customerPhone: "+91 99887 66221",
        customerEmail: "rohan.sample@example.com",
        mode: "Dine-in",
        tableNumber: "T-08",
        status: "Ready for Pickup",
        paymentMethod: "Cash at Restaurant",
        paymentStatus: "Pay at Counter",
        subtotal: 260,
        charges: 0,
        total: 260,
        itemCount: 3,
        itemsSummary: "1× Veg Fried Rice, 2× Butter Naan",
        orderNote: "Pack condiments separately",
        estimatedPrepMinutes: 20,
        cancellationStatus: "None",
        confirmedBy: actor.name,
        confirmedAt: new Date(Date.now() - 40 * 60000).toISOString(),
        preparingAt: new Date(Date.now() - 32 * 60000).toISOString(),
        readyAt: new Date(Date.now() - 5 * 60000).toISOString(),
        isGuest: true,
        isSample: true,
      },
      {
        id: "sample_ord_1045",
        orderRef: "DE-1045",
        customerUid: "",
        customerName: "Meera Joshi (Sample)",
        customerPhone: "+91 98230 11890",
        customerEmail: "meera.sample@example.com",
        mode: "Takeaway",
        status: "Completed",
        paymentMethod: "UPI",
        paymentStatus: "Simulated Paid",
        subtotal: 340,
        charges: 0,
        total: 340,
        itemCount: 1,
        itemsSummary: "1× Butter Chicken",
        orderNote: "",
        estimatedPrepMinutes: 22,
        cancellationStatus: "None",
        confirmedBy: actor.name,
        confirmedAt: new Date(Date.now() - 90 * 60000).toISOString(),
        preparingAt: new Date(Date.now() - 80 * 60000).toISOString(),
        readyAt: new Date(Date.now() - 60 * 60000).toISOString(),
        completedAt: new Date(Date.now() - 55 * 60000).toISOString(),
        isGuest: true,
        isSample: true,
      },
    ];

    for (const o of sampleOrders) {
      batch.set(doc(db, "orders", o.id), {
        ...o,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, "orderTracking", o.orderRef), {
        orderRef: o.orderRef,
        orderId: o.id,
        mode: o.mode,
        status: o.status,
        cancellationStatus: o.cancellationStatus,
        estimatedPrepMinutes: o.estimatedPrepMinutes || 25,
        itemCount: o.itemCount,
        itemsSummary: o.itemsSummary,
        total: o.total,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, "payments", `pay_${o.id}`), {
        id: `pay_${o.id}`,
        orderId: o.id,
        orderRef: o.orderRef,
        customerUid: "",
        method: o.paymentMethod,
        amount: o.total,
        status: o.paymentStatus,
        testMode: true,
        referenceCode: `SAMPLE-${o.orderRef}`,
        isSample: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      count++;
    }
  }

  // 7. Sample Reservations (today's date)
  const existingRes = await getDocs(collection(db, "reservations"));
  if (existingRes.empty) {
    const today = new Date().toISOString().slice(0, 10);
    const sampleReservations: Array<Omit<ReservationRecord, "createdAt" | "updatedAt">> = [
      {
        id: "sample_res_2831",
        reservationRef: "RS-2831",
        customerUid: "",
        customerName: "Vikram Singh (Sample)",
        customerPhone: "+91 98221 44556",
        customerEmail: "vikram.sample@example.com",
        date: today,
        timeSlot: "19-00",
        timeLabel: "7:00 PM",
        partySize: 4,
        durationMinutes: 90,
        gracePeriodMinutes: 15,
        tableId: "table_08",
        tableCode: "T-08",
        status: "Confirmed",
        specialRequests: "Window seating if available (Sample)",
        isGuest: true,
        isSample: true,
      },
      {
        id: "sample_res_2830",
        reservationRef: "RS-2830",
        customerUid: "",
        customerName: "Sneha Iyer (Sample)",
        customerPhone: "+91 98233 77889",
        customerEmail: "sneha.sample@example.com",
        date: today,
        timeSlot: "19-30",
        timeLabel: "7:30 PM",
        partySize: 2,
        durationMinutes: 90,
        gracePeriodMinutes: 15,
        tableId: "table_02",
        tableCode: "T-02",
        status: "Confirmed",
        specialRequests: "",
        isGuest: true,
        isSample: true,
      },
    ];

    for (const r of sampleReservations) {
      batch.set(doc(db, "reservations", r.id), {
        ...r,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const blocks = get90MinBlocks(r.timeSlot);
      blocks.forEach((b) => {
        const lockId = `${r.tableId}_${r.date}_${b}`;
        batch.set(doc(db, "reservationLocks", lockId), {
          id: lockId,
          reservationId: r.id,
          tableId: r.tableId,
          tableCode: r.tableCode,
          date: r.date,
          blockSlot: b,
          status: "Active",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      count++;
    }
  }

  const safeActorName = (actor.name || "Administrator").trim().slice(0, 100) || "Administrator";
  const logId = makeId("log");
  batch.set(doc(db, "activityLogs", logId), {
    id: logId,
    actorUid: actor.uid,
    actorName: safeActorName,
    actorRole: actor.role || "Administrator",
    action: "Initialized restaurant sample dataset",
    entityType: "system",
    entityId: "seed",
    details: `${count} starter documents created (clearly flagged as sample data)`,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, "seedSampleDatabase");
  }
  return { seededCount: count };
}
