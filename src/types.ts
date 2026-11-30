export type Portal = "customer" | "staff" | "kitchen" | "admin";

export type CustomerPage =
  | "home"
  | "menu"
  | "reservations"
  | "orders"
  | "cart"
  | "checkout"
  | "confirmation"
  | "tracking";

export type StaffPage =
  | "dashboard"
  | "orders"
  | "reservations"
  | "menu"
  | "customers"
  | "settings";

export type KitchenPage = "board" | "history";

export type AdminPage = "overview" | "users" | "reports" | "configuration" | "activity";

export type UserRole =
  | "Customer"
  | "Kitchen Staff"
  | "Cashier"
  | "Restaurant Manager"
  | "Administrator";

export type StaffRole = "Administrator" | "Restaurant Manager" | "Cashier" | "Kitchen Staff";

export type OrderMode = "Takeaway" | "Dine-in";

export type OrderStatus =
  | "Placed"
  | "Confirmed"
  | "Preparing"
  | "Ready for Pickup"
  | "Completed"
  | "Rejected"
  | "Cancelled";

export type CancellationStatus = "None" | "Requested" | "Approved" | "Rejected";

export type PaymentMethod = "UPI" | "Debit / Credit Card" | "Cash at Restaurant";

export type PaymentStatus =
  | "Simulated Paid"
  | "Pay at Counter"
  | "Pending"
  | "Refunded (Test Mode)";

export type ReservationStatus =
  | "Pending"
  | "Confirmed"
  | "Seated"
  | "Completed"
  | "Cancelled"
  | "No-Show";

// Validation Synchronicity constants matching firebase-blueprint.json
export const VALIDATION_LIMITS = {
  idPattern: /^[a-zA-Z0-9_\-]+$/,
  emailPattern: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
  datePattern: /^\d{4}-\d{2}-\d{2}$/,
  slotPattern: /^\d{2}-\d{2}$/,
  nameMax: 100,
  phoneMax: 32,
  emailMax: 160,
  descriptionMax: 400,
  noteMax: 300,
  reasonMax: 240,
  imageUrlMax: 120000,
  reservationDurationMinutes: 90,
  reservationGraceMinutes: 15,
  reservationModifyCutoffHours: 2,
} as const;

export const BOOTSTRAPPED_ADMIN_EMAIL = "rushikeshgaikwad2027@gmail.com";

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CustomizationOption {
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  multiSelect: boolean;
  options: CustomizationOption[];
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  description: string;
  price: number;
  isVeg: boolean;
  isAvailable: boolean;
  isPopular?: boolean;
  imageUrl?: string;
  imagePosition?: string;
  customizationIds?: string[];
  isSample?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CartItem {
  cartKey: string;
  menuItemId: string;
  name: string;
  categoryName: string;
  basePrice: number;
  unitPrice: number;
  qty: number;
  isVeg: boolean;
  imageUrl?: string;
  imagePosition?: string;
  spiceLevel: string;
  addons: string[];
  note: string;
}

export interface OrderRecord {
  id: string;
  orderRef: string;
  customerUid: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  mode: OrderMode;
  tableNumber?: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  charges: number;
  total: number;
  itemCount: number;
  itemsSummary: string;
  orderNote?: string;
  estimatedPrepMinutes?: number;
  cancellationStatus: CancellationStatus;
  cancellationReason?: string;
  confirmedBy?: string;
  confirmedAt?: string;
  preparingAt?: string;
  readyAt?: string;
  completedAt?: string;
  isGuest: boolean;
  isSample: boolean;
  serverSignature?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderItemRecord {
  id: string;
  orderId: string;
  customerUid: string;
  menuItemId: string;
  menuItemName: string;
  unitPrice: number;
  qty: number;
  spiceLevel?: string;
  addons?: string[];
  lineTotal: number;
  note?: string;
  createdAt?: unknown;
}

export interface OrderTrackingPublic {
  orderRef: string;
  orderId: string;
  mode: OrderMode;
  status: OrderStatus;
  cancellationStatus: CancellationStatus;
  estimatedPrepMinutes: number;
  itemCount: number;
  itemsSummary: string;
  total: number;
  confirmedAt?: string;
  preparingAt?: string;
  readyAt?: string;
  completedAt?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface RestaurantTable {
  id: string;
  tableCode: string;
  label: string;
  capacity: number;
  capacityConfigured: boolean;
  zone: string;
  active: boolean;
  isSample?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ReservationRecord {
  id: string;
  reservationRef: string;
  customerUid: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  date: string;
  timeSlot: string;
  timeLabel: string;
  partySize: number;
  durationMinutes: number;
  gracePeriodMinutes: number;
  tableId: string;
  tableCode: string;
  status: ReservationStatus;
  specialRequests?: string;
  isGuest: boolean;
  isSample: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ReservationLock {
  id: string;
  reservationId: string;
  tableId: string;
  tableCode: string;
  date: string;
  blockSlot: string;
  status: "Active" | "Released";
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CustomerRecord {
  id: string;
  uid?: string;
  fullName: string;
  phone: string;
  email?: string;
  totalOrders: number;
  totalReservations: number;
  isSample: boolean;
  lastActivityAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StaffMember {
  uid: string;
  fullName: string;
  email: string;
  phone?: string;
  role: StaffRole;
  active: boolean;
  isSample?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StaffInvite {
  email: string;
  fullName: string;
  role: StaffRole;
  active: boolean;
  invitedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  orderRef: string;
  customerUid: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  testMode: boolean;
  referenceCode: string;
  isSample?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface NotificationRecord {
  id: string;
  recipientUid: string;
  recipientRole: "Customer" | "Staff" | "Kitchen" | "Admin" | "All";
  type: "order" | "reservation" | "kitchen" | "system";
  title: string;
  message: string;
  relatedId?: string;
  read: boolean;
  createdAt?: unknown;
}

export interface ActivityLogRecord {
  id: string;
  actorUid: string;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  details?: string;
  createdAt?: unknown;
}

export interface RestaurantSettings {
  restaurantName: string;
  outletType?: string;
  city: string;
  state: string;
  address?: string;
  cuisines?: string;
  tableCount: number;
  openingHoursConfigured?: boolean;
  openingHours?: string;
  takeawayEnabled: boolean;
  dineInMethod: "pending_configuration" | "pre_order" | "table_qr";
  homeDeliveryEnabled: boolean;
  manualOrderConfirmationRequired: boolean;
  reservationDurationMinutes: number;
  reservationGraceMinutes: number;
  reservationModifyCutoffHours: number;
  reservationAdvancePaymentRequired: boolean;
  applicableChargesConfigured?: boolean;
  applicableChargesRate?: number;
  upiEnabled?: boolean;
  cardEnabled?: boolean;
  cashEnabled?: boolean;
  paymentTestMode: boolean;
  updatedAt?: unknown;
}

export interface AuthSession {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  role: UserRole;
  staffProfile: StaffMember | null;
  customerProfile: CustomerRecord | null;
}
