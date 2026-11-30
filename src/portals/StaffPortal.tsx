import React, { useEffect, useState } from "react";
import {
  AppShell,
  Badge,
  Button,
  compressFoodImage,
  formatDishImageStyle,
  Icon,
  KpiCard,
  PanelHead,
  RoleLogin,
} from "../components/SharedUI";
import { RESERVATION_SLOTS, SAMPLE_CATEGORIES, SAMPLE_CUSTOMIZATIONS } from "../data/seedData";
import { checkReservationAvailability, prepareOrderOnServer, type AvailabilityResponse } from "../services/api";
import {
  createAtomicReservation,
  formatTimestamp,
  getOrderItemsForOrder,
  makeId,
  markNotificationRead,
  persistVerifiedOrder,
  saveMenuCategory,
  saveMenuItem,
  seedSampleDatabase,
  staffUpdateOrderStatus,
  subscribeAllOrders,
  subscribeAllReservations,
  subscribeCustomers,
  subscribeNotifications,
  toggleMenuItemAvailability,
  toMillis,
  updateReservationStatusAndReleaseLocks,
} from "../services/firestoreService";
import type {
  AuthSession,
  CustomerRecord,
  CustomizationGroup,
  MenuCategory,
  MenuItem,
  NotificationRecord,
  OrderItemRecord,
  OrderMode,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  Portal,
  ReservationRecord,
  ReservationStatus,
  RestaurantSettings,
  RestaurantTable,
  StaffPage,
} from "../types";

export function statusTone(status: OrderStatus): string {
  switch (status) {
    case "Placed":
      return "warning";
    case "Confirmed":
    case "Preparing":
      return "info";
    case "Ready for Pickup":
    case "Completed":
      return "success";
    default:
      return "neutral";
  }
}

export function reservationTone(status: ReservationStatus): string {
  switch (status) {
    case "Confirmed":
    case "Seated":
    case "Completed":
      return "success";
    case "Pending":
      return "warning";
    default:
      return "neutral";
  }
}

export function StaffPortal({
  switchPortal,
  session,
  authLoading,
  categories,
  menuItems,
  customizations,
  tables,
  settings,
}: {
  switchPortal: (p: Portal) => void;
  session: AuthSession | null;
  authLoading: boolean;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  customizations: CustomizationGroup[];
  tables: RestaurantTable[];
  settings: RestaurantSettings;
}) {
  const allowedRoles = ["Administrator", "Restaurant Manager", "Cashier"];
  const authorized = Boolean(session && allowedRoles.includes(session.role));

  const [page, setPage] = useState<StaffPage>("dashboard");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [createOrderOpen, setCreateOrderOpen] = useState(false);

  useEffect(() => {
    if (!authorized || !session) return;
    const u1 = subscribeAllOrders(setOrders);
    const u2 = subscribeAllReservations(setReservations);
    const u3 = subscribeCustomers(setCustomers);
    const u4 = subscribeNotifications("Staff", session.uid, setNotifications);
    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, [authorized, session]);

  if (!authorized || !session) {
    return (
      <RoleLogin
        title="Staff operations"
        description="Sign in with Cashier, Restaurant Manager, or Administrator credentials to manage orders and reservations."
        requiredRoles={allowedRoles}
        session={session}
        authLoading={authLoading}
        onBack={() => switchPortal("customer")}
      />
    );
  }

  const pendingOrdersCount = orders.filter((o) => o.status === "Placed").length;
  const liveSelectedOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  return (
    <AppShell
      portal="staff"
      page={page}
      setPage={(p) => setPage(p as StaffPage)}
      switchPortal={switchPortal}
      session={session}
      pendingOrdersCount={pendingOrdersCount}
      notifications={notifications}
      onMarkNotificationRead={(id) => void markNotificationRead(id)}
    >
      {page === "dashboard" && (
        <StaffDashboard
          session={session}
          orders={orders}
          reservations={reservations}
          menuItems={menuItems}
          go={setPage}
          select={setSelectedOrder}
          onOpenCreateOrder={() => setCreateOrderOpen(true)}
        />
      )}
      {page === "orders" && (
        <OrderManagement
          orders={orders}
          select={setSelectedOrder}
          onOpenCreateOrder={() => setCreateOrderOpen(true)}
        />
      )}
      {page === "reservations" && (
        <ReservationManagement
          reservations={reservations}
          tables={tables}
          session={session}
          settings={settings}
        />
      )}
      {page === "menu" && (
        <MenuManagement
          categories={categories.length > 0 ? categories : SAMPLE_CATEGORIES}
          menuItems={menuItems}
          customizations={customizations.length > 0 ? customizations : SAMPLE_CUSTOMIZATIONS}
          canEditDetails={session.role === "Administrator" || session.role === "Restaurant Manager"}
          session={session}
        />
      )}
      {page === "customers" && (
        <Customers customers={customers} orders={orders} reservations={reservations} />
      )}
      {page === "settings" && <StaffSettings session={session} />}

      {liveSelectedOrder && (
        <OrderDrawer
          order={liveSelectedOrder}
          session={session}
          close={() => setSelectedOrder(null)}
          kitchen={() => {
            setSelectedOrder(null);
            switchPortal("kitchen");
          }}
        />
      )}

      {createOrderOpen && (
        <CreateOrderModal
          menuItems={menuItems}
          tables={tables}
          settings={settings}
          close={() => setCreateOrderOpen(false)}
          onCreated={() => {
            setCreateOrderOpen(false);
            setPage("orders");
          }}
        />
      )}
    </AppShell>
  );
}

function StaffDashboard({
  session,
  orders,
  reservations,
  menuItems,
  go,
  select,
  onOpenCreateOrder,
}: {
  session: AuthSession;
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  menuItems: MenuItem[];
  go: (p: StaffPage) => void;
  select: (o: OrderRecord) => void;
  onOpenCreateOrder: () => void;
}) {
  const pendingCount = orders.filter((o) => o.status === "Placed").length;
  const cancelReqCount = orders.filter((o) => o.cancellationStatus === "Requested").length;
  const completedCount = orders.filter((o) => o.status === "Completed").length;
  const activeReservations = reservations.filter((r) =>
    ["Pending", "Confirmed", "Seated"].includes(r.status),
  );
  const unavailableItemsCount = menuItems.filter((m) => !m.isAvailable).length;
  const revenueTotal = orders
    .filter((o) => !["Rejected", "Cancelled"].includes(o.status))
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const liveOrderCount = orders.filter((o) => !o.isSample).length;

  // Build 7-day order trend counts from Firestore orders
  const dayBuckets = Array.from({ length: 7 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const dateKey = d.toISOString().slice(0, 10);
    const label = idx === 6 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" });
    const count = orders.filter((o) => {
      const ms = toMillis(o.createdAt);
      if (!ms) return idx === 6 && o.isSample;
      return new Date(ms).toISOString().slice(0, 10) === dateKey;
    }).length;
    return { label, count };
  });
  const maxDayCount = Math.max(4, ...dayBuckets.map((b) => b.count));

  return (
    <main className="ops-content">
      <div className="welcome-row">
        <div>
          <h2>Welcome back, {session.displayName.split(" ")[0]}.</h2>
          <p>Live operations for The Urban Tadka · Pune ({liveOrderCount} live orders recorded)</p>
        </div>
        <div>
          <Button variant="outline" onClick={() => go("reservations")}>
            <Icon name="calendar" /> Reservations
          </Button>
          <Button onClick={onOpenCreateOrder}>
            <Icon name="plus" /> Create phone/walk-in order
          </Button>
        </div>
      </div>

      <div className="kpi-grid staff-kpis">
        <KpiCard
          label="Total orders"
          value={String(orders.length)}
          delta={`${liveOrderCount} live · ${orders.length - liveOrderCount} sample`}
          icon="order"
        />
        <KpiCard
          label="Awaiting confirmation"
          value={String(pendingCount)}
          delta={pendingCount > 0 ? "Manual approval required" : "All caught up"}
          icon="clock"
          tone="amber"
        />
        <KpiCard
          label="Completed orders"
          value={String(completedCount)}
          delta={orders.length ? `${Math.round((completedCount / orders.length) * 100)}% completion` : "0%"}
          icon="check"
        />
        <KpiCard
          label="Active reservations"
          value={String(activeReservations.length)}
          delta={activeReservations[0] ? `Next: ${activeReservations[0].timeLabel}` : "No upcoming"}
          icon="calendar"
          tone="blue"
        />
        <KpiCard
          label="Total order value"
          value={`₹${revenueTotal.toLocaleString("en-IN")}`}
          delta="Test payment mode"
          icon="report"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <PanelHead title="Order trend" link="Last 7 days" />
          <div className="bar-chart">
            <div className="y-labels">
              <span>{maxDayCount}</span>
              <span>{Math.round(maxDayCount * 0.75)}</span>
              <span>{Math.round(maxDayCount * 0.5)}</span>
              <span>{Math.round(maxDayCount * 0.25)}</span>
              <span>0</span>
            </div>
            <div className="bars">
              {dayBuckets.map((b, i) => (
                <div key={i}>
                  <i style={{ height: `${Math.max(6, Math.round((b.count / maxDayCount) * 100))}%` }}>
                    <b>{b.count}</b>
                  </i>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel alert-panel">
          <PanelHead title="Operational alerts" link="Live status" />
          <div className="alert warning">
            <span>!</span>
            <div>
              <b>{pendingCount} orders awaiting staff confirmation</b>
              <p>Orders only reach the Kitchen Board once confirmed.</p>
            </div>
            <button type="button" onClick={() => go("orders")}>
              Review
            </button>
          </div>
          {cancelReqCount > 0 && (
            <div className="alert error">
              <span>!</span>
              <div>
                <b>{cancelReqCount} cancellation request(s)</b>
                <p>Requires staff approval or rejection.</p>
              </div>
              <button type="button" onClick={() => go("orders")}>
                Review
              </button>
            </div>
          )}
          <div className="alert info">
            <span>i</span>
            <div>
              <b>{unavailableItemsCount} menu item(s) marked unavailable</b>
              <p>Disabled automatically on customer menu.</p>
            </div>
            <button type="button" onClick={() => go("menu")}>
              Menu
            </button>
          </div>
        </section>
      </div>

      <div className="dashboard-grid lower">
        <section className="panel recent">
          <PanelHead title="Recent orders" link="View all" onClick={() => go("orders")} />
          <OrderTable rows={orders.slice(0, 6)} select={select} />
        </section>
        <section className="panel upcoming">
          <PanelHead
            title="Upcoming reservations"
            link="Manage"
            onClick={() => go("reservations")}
          />
          {activeReservations.length === 0 ? (
            <p style={{ padding: 20, fontSize: 11, color: "var(--muted)" }}>
              No active reservations yet.
            </p>
          ) : (
            activeReservations.slice(0, 5).map((r) => (
              <div className="reservation-row" key={r.id}>
                <span>{r.timeLabel}</span>
                <div className="avatar small">
                  {r.customerName
                    .split(" ")
                    .slice(0, 2)
                    .map((x) => x[0]?.toUpperCase())
                    .join("")}
                </div>
                <p>
                  <b>{r.customerName}</b>
                  <small>
                    {r.date} · {r.partySize} guests
                  </small>
                </p>
                <Badge tone={reservationTone(r.status)}>{r.tableCode}</Badge>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

export function OrderTable({
  rows,
  select,
}: {
  rows: OrderRecord[];
  select: (o: OrderRecord) => void;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Mode</th>
            <th>Time</th>
            <th>Payment</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center", padding: 24, color: "var(--muted)" }}>
                No orders matching filter.
              </td>
            </tr>
          ) : (
            rows.map((o) => (
              <tr key={o.id} onClick={() => select(o)}>
                <td>
                  <b>
                    #{o.orderRef} {o.isSample && <Badge tone="neutral">Sample</Badge>}
                  </b>
                  <small>{o.itemsSummary}</small>
                </td>
                <td>
                  {o.customerName}
                  <small>{o.customerPhone}</small>
                </td>
                <td>
                  {o.mode}
                  {o.tableNumber ? ` (${o.tableNumber})` : ""}
                </td>
                <td>{formatTimestamp(o.createdAt)}</td>
                <td>
                  <b>₹{o.total}</b>
                  <small>{o.paymentMethod}</small>
                </td>
                <td>
                  <Badge tone={statusTone(o.status)}>{o.status}</Badge>
                  {o.cancellationStatus === "Requested" && (
                    <Badge tone="warning">Cancel Req</Badge>
                  )}
                </td>
                <td>
                  <Icon name="chevron" size={16} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function OrderManagement({
  orders,
  select,
  onOpenCreateOrder,
}: {
  orders: OrderRecord[];
  select: (o: OrderRecord) => void;
  onOpenCreateOrder: () => void;
}) {
  const [filter, setFilter] = useState("All orders");
  const [search, setSearch] = useState("");

  const placedCount = orders.filter((o) => o.status === "Placed").length;
  const cancelCount = orders.filter((o) => o.cancellationStatus === "Requested").length;

  const filtered = orders.filter((o) => {
    const matchesSearch =
      !search ||
      o.orderRef.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search);
    if (!matchesSearch) return false;
    switch (filter) {
      case "New orders":
        return o.status === "Placed";
      case "Confirmed":
        return o.status === "Confirmed";
      case "Preparing":
        return o.status === "Preparing";
      case "Ready":
        return o.status === "Ready for Pickup";
      case "Completed":
        return o.status === "Completed";
      case "Cancellation requests":
        return o.cancellationStatus === "Requested";
      default:
        return true;
    }
  });

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order # or customer"
          />
        </div>
        <Button onClick={onOpenCreateOrder}>
          <Icon name="plus" /> Create walk-in / phone order
        </Button>
      </div>
      <div className="filter-tabs">
        {[
          "All orders",
          "New orders",
          "Confirmed",
          "Preparing",
          "Ready",
          "Completed",
          "Cancellation requests",
        ].map((f) => (
          <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
            {f}
            {f === "New orders" && placedCount > 0 && <span>{placedCount}</span>}
            {f === "Cancellation requests" && cancelCount > 0 && <span>{cancelCount}</span>}
          </button>
        ))}
      </div>
      <section className="panel orders-panel">
        <div className="table-tools">
          <span>Showing {filtered.length} orders</span>
          <div>
            <button type="button" onClick={() => setFilter("All orders")}>
              Reset filters
            </button>
          </div>
        </div>
        <OrderTable rows={filtered} select={select} />
      </section>
    </main>
  );
}

function OrderDrawer({
  order,
  session,
  close,
  kitchen,
}: {
  order: OrderRecord;
  session: AuthSession;
  close: () => void;
  kitchen: () => void;
}) {
  const [lineItems, setLineItems] = useState<OrderItemRecord[]>([]);
  const [prepMins, setPrepMins] = useState(order.estimatedPrepMinutes || 25);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setPrepMins(order.estimatedPrepMinutes || 25);
    let active = true;
    getOrderItemsForOrder(order.id)
      .then((items) => {
        if (active) setLineItems(items);
      })
      .catch(() => {
        // Sample orders may not have separate orderItems subdocs
      });
    return () => {
      active = false;
    };
  }, [order.id, order.estimatedPrepMinutes]);

  const actor = { uid: session.uid, name: session.displayName, role: session.role };

  const handleAction = async (
    nextStatus: OrderStatus,
    extra?: { estimatedPrepMinutes?: number; cancellationStatus?: "Approved" | "Rejected"; paymentStatus?: OrderRecord["paymentStatus"] },
  ) => {
    setError("");
    setBusy(true);
    try {
      await staffUpdateOrderStatus(order, nextStatus, actor, extra);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update order.");
    } finally {
      setBusy(false);
    }
  };

  const initials =
    order.customerName
      .split(" ")
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join("") || "GU";

  return (
    <div className="drawer-backdrop" onMouseDown={close}>
      <aside className="order-drawer" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <div>
            <span>ORDER DETAILS</span>
            <h2>#{order.orderRef}</h2>
            <p>
              {formatTimestamp(order.createdAt)} · {order.mode}
              {order.tableNumber ? ` · ${order.tableNumber}` : ""}
            </p>
          </div>
          <button onClick={close} aria-label="Close drawer">
            <Icon name="close" />
          </button>
        </header>
        <div className="drawer-status">
          <Badge tone={statusTone(order.status)}>{order.status}</Badge>
          <small>
            {order.status === "Placed"
              ? "Awaiting staff confirmation before kitchen receives it"
              : order.status === "Confirmed"
                ? "Confirmed & queued in Kitchen Board"
                : `Status: ${order.status}`}
          </small>
        </div>

        {error && (
          <div className="auth-error-box" style={{ margin: "12px 23px 0" }}>
            {error}
          </div>
        )}

        {order.cancellationStatus === "Requested" && (
          <section style={{ background: "#fff8eb" }}>
            <h3>Cancellation request</h3>
            <p style={{ fontSize: 12, margin: "6px 0 12px" }}>
              Reason: <b>{order.cancellationReason || "Customer requested cancellation"}</b>
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                variant="danger"
                disabled={busy}
                onClick={() =>
                  void handleAction("Cancelled", {
                    cancellationStatus: "Approved",
                    paymentStatus:
                      order.paymentStatus === "Simulated Paid"
                        ? "Refunded (Test Mode)"
                        : order.paymentStatus,
                  })
                }
              >
                Approve cancellation
              </Button>
              <Button
                variant="outline"
                disabled={busy}
                onClick={() =>
                  void handleAction(order.status, { cancellationStatus: "Rejected" })
                }
              >
                Reject request
              </Button>
            </div>
          </section>
        )}

        <section>
          <h3>Customer</h3>
          <div className="customer-line">
            <div className="avatar small">{initials}</div>
            <p>
              <b>{order.customerName}</b>
              <span>
                {order.customerPhone}
                {order.customerEmail ? ` · ${order.customerEmail}` : ""}
              </span>
            </p>
            <Badge tone="neutral">{order.isGuest ? "Guest" : "Registered"}</Badge>
          </div>
        </section>

        <section>
          <h3>Order items</h3>
          {lineItems.length > 0 ? (
            lineItems.map((item) => (
              <div className="drawer-item" key={item.id}>
                <span>{item.qty}×</span>
                <p>
                  <b>{item.menuItemName}</b>
                  {(item.spiceLevel || (item.addons && item.addons.length > 0) || item.note) && (
                    <small>
                      {[
                        item.spiceLevel ? `${item.spiceLevel} spice` : "",
                        item.addons?.length ? item.addons.join(", ") : "",
                        item.note || "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </small>
                  )}
                </p>
                <b>₹{item.lineTotal}</b>
              </div>
            ))
          ) : (
            <p style={{ fontSize: 12 }}>{order.itemsSummary}</p>
          )}
          {order.orderNote && (
            <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>
              Note: {order.orderNote}
            </p>
          )}
          <div className="total-line">
            <span>Total</span>
            <b>₹{order.total}</b>
          </div>
        </section>

        <section>
          <h3>Payment (Test Mode)</h3>
          <div className="two-col">
            <span>{order.paymentMethod}</span>
            <Badge tone={order.paymentStatus === "Simulated Paid" ? "success" : "warning"}>
              {order.paymentStatus}
            </Badge>
          </div>
        </section>

        {order.status === "Placed" && (
          <section>
            <h3>Preparation estimate (minutes)</h3>
            <input
              type="number"
              min={5}
              max={180}
              value={prepMins}
              onChange={(e) => setPrepMins(Number(e.target.value) || 25)}
              style={{
                width: "100%",
                height: 40,
                border: "1px solid var(--line)",
                borderRadius: 8,
                padding: "0 10px",
              }}
            />
          </section>
        )}

        <section>
          <h3>Order timeline</h3>
          <div className="timeline">
            <i></i>
            <div>
              <b>Order placed</b>
              <span>{formatTimestamp(order.createdAt)}</span>
            </div>
            <i className={order.confirmedAt ? "" : "active"}></i>
            <div>
              <b>{order.confirmedAt ? "Staff confirmed" : "Awaiting staff confirmation"}</b>
              <span>{order.confirmedAt ? formatTimestamp(order.confirmedAt) : "Pending"}</span>
            </div>
            {order.preparingAt && (
              <>
                <i></i>
                <div>
                  <b>Kitchen preparing</b>
                  <span>{formatTimestamp(order.preparingAt)}</span>
                </div>
              </>
            )}
            {order.readyAt && (
              <>
                <i></i>
                <div>
                  <b>Ready for pickup</b>
                  <span>{formatTimestamp(order.readyAt)}</span>
                </div>
              </>
            )}
            {order.completedAt && (
              <>
                <i></i>
                <div>
                  <b>Completed</b>
                  <span>{formatTimestamp(order.completedAt)}</span>
                </div>
              </>
            )}
          </div>
        </section>

        <footer>
          {order.status === "Placed" ? (
            <>
              <Button
                variant="danger"
                disabled={busy}
                onClick={() => void handleAction("Rejected")}
              >
                Reject order
              </Button>
              <Button
                disabled={busy}
                onClick={() => void handleAction("Confirmed", { estimatedPrepMinutes: prepMins })}
              >
                {busy ? "Confirming..." : "Confirm & send to kitchen"}
              </Button>
            </>
          ) : ["Confirmed", "Preparing"].includes(order.status) ? (
            <>
              <Button variant="outline" onClick={kitchen}>
                Open kitchen board
              </Button>
              <Button
                disabled={busy}
                onClick={() => void handleAction("Ready for Pickup")}
              >
                Mark ready
              </Button>
            </>
          ) : order.status === "Ready for Pickup" ? (
            <Button disabled={busy} onClick={() => void handleAction("Completed")}>
              Mark completed &amp; handed off
            </Button>
          ) : (
            <Button variant="outline" onClick={close}>
              Close drawer
            </Button>
          )}
        </footer>
      </aside>
    </div>
  );
}

function CreateOrderModal({
  menuItems,
  tables,
  settings,
  close,
  onCreated,
}: {
  menuItems: MenuItem[];
  tables: RestaurantTable[];
  settings: RestaurantSettings;
  close: () => void;
  onCreated: () => void;
}) {
  const availableItems = menuItems.filter((m) => m.isAvailable);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [mode, setMode] = useState<OrderMode>("Takeaway");
  const [tableNumber, setTableNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash at Restaurant");
  const [orderNote, setOrderNote] = useState("Walk-in / phone order created by staff");
  const [qtys, setQtys] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const selectedItems = availableItems.filter((m) => (qtys[m.id] || 0) > 0);
  const totalPreview = selectedItems.reduce((s, m) => s + m.price * (qtys[m.id] || 0), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      setError("Select at least one available menu item.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const prepared = await prepareOrderOnServer({
        idempotencyKey: `staff_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        customerName,
        customerPhone,
        customerEmail: "",
        mode,
        tableNumber,
        paymentMethod,
        orderNote,
        items: selectedItems.map((m) => ({
          menuItemId: m.id,
          qty: qtys[m.id] || 1,
          spiceLevel: "Medium",
          addons: [],
          note: "",
        })),
      });
      await persistVerifiedOrder(prepared, prepared.verifiedItems);
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create order.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="dialog dialog-wide" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close modal">
          <Icon name="close" />
        </button>
        <h2>Create phone / walk-in order</h2>
        <p>
          Server validates menu prices &amp; availability before storing in Firestore (
          {settings.paymentTestMode ? "Test payment mode" : "Live"}).
        </p>
        {error && <div className="auth-error-box">{error}</div>}
        <form onSubmit={(e) => void handleSubmit(e)}>
          <div className="field-grid">
            <label>
              Customer name
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Walk-in / phone customer"
              />
            </label>
            <label>
              Mobile number
              <input
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98765 43210"
              />
            </label>
            <label>
              Order mode
              <select value={mode} onChange={(e) => setMode(e.target.value as OrderMode)}>
                <option value="Takeaway">Takeaway</option>
                <option value="Dine-in">Dine-in</option>
              </select>
            </label>
            <label>
              Payment method
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              >
                <option value="Cash at Restaurant">Cash at Restaurant</option>
                <option value="UPI">UPI (Test Mode)</option>
                <option value="Debit / Credit Card">Debit / Credit Card (Test Mode)</option>
              </select>
            </label>
            {mode === "Dine-in" && (
              <label className="full">
                Table
                <select value={tableNumber} onChange={(e) => setTableNumber(e.target.value)}>
                  <option value="">Select table (optional)</option>
                  {tables.map((t) => (
                    <option key={t.id} value={t.tableCode}>
                      {t.tableCode} ({t.capacity} seats · {t.zone})
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="staff-item-picker">
            {availableItems.map((m) => (
              <div key={m.id} className="staff-picker-row">
                <div>
                  <b>{m.name}</b>
                  <small>
                    {m.categoryName} · ₹{m.price}
                  </small>
                </div>
                <div className="quantity small">
                  <button
                    type="button"
                    onClick={() =>
                      setQtys((prev) => ({ ...prev, [m.id]: Math.max(0, (prev[m.id] || 0) - 1) }))
                    }
                  >
                    <Icon name="minus" size={14} />
                  </button>
                  <span>{qtys[m.id] || 0}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQtys((prev) => ({ ...prev, [m.id]: Math.min(20, (prev[m.id] || 0) + 1) }))
                    }
                  >
                    <Icon name="plus" size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <label style={{ marginTop: 12 }}>
            Order note
            <input value={orderNote} onChange={(e) => setOrderNote(e.target.value)} />
          </label>

          <div className="modal-actions-row">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? "Creating..." : `Create order · ₹${totalPreview}`}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ReservationManagement({
  reservations,
  tables,
  session,
  settings,
}: {
  reservations: ReservationRecord[];
  tables: RestaurantTable[];
  session: AuthSession;
  settings: RestaurantSettings;
}) {
  const [view, setView] = useState<"Calendar" | "List">("List");
  const [addOpen, setAddOpen] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");

  const actor = { uid: session.uid, name: session.displayName, role: session.role };

  const handleStatus = async (res: ReservationRecord, newStatus: ReservationStatus) => {
    setError("");
    setBusyId(res.id);
    try {
      await updateReservationStatusAndReleaseLocks(res, newStatus, actor);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update reservation.");
    } finally {
      setBusyId("");
    }
  };

  // Build 7 days starting today for calendar grid
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      iso: d.toISOString().slice(0, 10),
      dayName: d.toLocaleDateString("en-IN", { weekday: "short" }).toUpperCase(),
      dayNum: String(d.getDate()),
      isToday: i === 0,
    };
  });

  const slotTopPercent = (slot: string): string => {
    const [hh, mm] = slot.split("-").map(Number);
    const mins = hh * 60 + mm;
    const minDay = 12 * 60;
    const maxDay = 22 * 60;
    const pct = Math.min(82, Math.max(4, Math.round(((mins - minDay) / (maxDay - minDay)) * 84)));
    return `${pct}%`;
  };

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="segmented">
          <button
            className={view === "List" ? "active" : ""}
            onClick={() => setView("List")}
          >
            List
          </button>
          <button
            className={view === "Calendar" ? "active" : ""}
            onClick={() => setView("Calendar")}
          >
            Calendar
          </button>
        </div>
        <div>
          <Button variant="outline" onClick={() => setView(view === "List" ? "Calendar" : "List")}>
            <Icon name="calendar" /> {reservations.length} total
          </Button>
          <Button onClick={() => setAddOpen(true)}>
            <Icon name="plus" /> Add reservation
          </Button>
        </div>
      </div>

      {error && (
        <div className="auth-error-box" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      {view === "Calendar" ? (
        <section className="panel reservation-board">
          <header>
            <h3>Next 7 Days Schedule</h3>
            <span>{tables.length || settings.tableCount} configurable tables</span>
          </header>
          <div className="calendar-week">
            {weekDays.map((d) => (
              <div className={d.isToday ? "today" : ""} key={d.iso}>
                {d.dayName}
                <b>{d.dayNum}</b>
              </div>
            ))}
          </div>
          <div className="schedule">
            <div className="times">
              {["12 PM", "2 PM", "6 PM", "8 PM", "10 PM"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            {weekDays.map((d) => {
              const dayItems = reservations.filter(
                (r) =>
                  r.date === d.iso &&
                  !["Cancelled", "No-Show"].includes(r.status),
              );
              return (
                <div className="day-column" key={d.iso}>
                  {dayItems.map((r, idx) => (
                    <article
                      key={r.id}
                      className={idx % 2 === 1 ? "gold" : ""}
                      style={{ top: slotTopPercent(r.timeSlot) }}
                    >
                      <b>
                        {r.timeLabel} · {r.customerName}
                      </b>
                      <span>
                        {r.partySize} guests · {r.tableCode} · {r.status}
                      </span>
                    </article>
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="panel">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Guest</th>
                  <th>Date &amp; time</th>
                  <th>Party / Table</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reservations.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: 24, color: "var(--muted)" }}>
                      No reservations found.
                    </td>
                  </tr>
                ) : (
                  reservations.map((r) => {
                    const isTerminal = ["Completed", "Cancelled", "No-Show"].includes(r.status);
                    return (
                      <tr key={r.id}>
                        <td>
                          <b>#{r.reservationRef}</b>
                          {r.isSample && <Badge tone="neutral">Sample</Badge>}
                        </td>
                        <td>
                          <b>{r.customerName}</b>
                          <small>{r.customerPhone}</small>
                        </td>
                        <td>
                          <b>{r.date}</b>
                          <small>{r.timeLabel} (90 min)</small>
                        </td>
                        <td>
                          <b>{r.partySize} guests</b>
                          <small>Table {r.tableCode}</small>
                        </td>
                        <td>
                          <Badge tone={reservationTone(r.status)}>{r.status}</Badge>
                        </td>
                        <td>
                          {!isTerminal && (
                            <div className="row-actions">
                              {r.status === "Pending" && (
                                <button
                                  type="button"
                                  disabled={busyId === r.id}
                                  onClick={() => void handleStatus(r, "Confirmed")}
                                >
                                  Confirm
                                </button>
                              )}
                              {r.status !== "Seated" && (
                                <button
                                  type="button"
                                  disabled={busyId === r.id}
                                  onClick={() => void handleStatus(r, "Seated")}
                                >
                                  Seat
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={busyId === r.id}
                                onClick={() => void handleStatus(r, "Completed")}
                              >
                                Complete
                              </button>
                              <button
                                type="button"
                                className="danger"
                                disabled={busyId === r.id}
                                onClick={() => void handleStatus(r, "No-Show")}
                              >
                                No-Show
                              </button>
                              <button
                                type="button"
                                className="danger"
                                disabled={busyId === r.id}
                                onClick={() => void handleStatus(r, "Cancelled")}
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="rule-note">
        <Icon name="clock" />
        <div>
          <b>Reservation rules</b>
          <p>
            90-minute duration · Free booking · Modify/cancel up to 2 hours before · 15-minute
            grace period before staff marks No-Show to release the table lock
          </p>
        </div>
      </div>

      {addOpen && (
        <AddReservationModal
          close={() => setAddOpen(false)}
          onCreated={() => setAddOpen(false)}
        />
      )}
    </main>
  );
}

function AddReservationModal({
  close,
  onCreated,
}: {
  close: () => void;
  onCreated: () => void;
}) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [partySize, setPartySize] = useState(4);
  const [timeSlot, setTimeSlot] = useState("19-30");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [selectedTableId, setSelectedTableId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    checkReservationAvailability({ date, timeSlot, partySize })
      .then((res) => {
        if (!active) return;
        setAvailability(res);
        setSelectedTableId(res.recommendedTable?.id || "");
      })
      .catch(() => {
        // Ignore transient
      });
    return () => {
      active = false;
    };
  }, [date, timeSlot, partySize]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const chosenTable = availability?.availableTables.find((t) => t.id === selectedTableId);
    if (!chosenTable) {
      setError("No suitable table available for that slot.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await createAtomicReservation({
        customerName,
        customerPhone,
        customerEmail: "",
        date,
        timeSlot,
        partySize,
        tableId: chosenTable.id,
        tableCode: chosenTable.tableCode,
        specialRequests,
        initialStatus: "Confirmed",
      });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create reservation.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="dialog dialog-wide" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close modal">
          <Icon name="close" />
        </button>
        <h2>Add phone / walk-in reservation</h2>
        <p>Locks a 90-minute table window atomically in Firestore.</p>
        {error && <div className="auth-error-box">{error}</div>}
        <form onSubmit={(e) => void handleSubmit(e)}>
          <div className="field-grid">
            <label>
              Guest name
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Guest full name"
              />
            </label>
            <label>
              Mobile number
              <input
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+91 98765 43210"
              />
            </label>
            <label>
              Date
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <label>
              Party size
              <select
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} guests
                  </option>
                ))}
              </select>
            </label>
            <label>
              Time slot
              <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
                {RESERVATION_SLOTS.map((s) => (
                  <option key={s.slot} value={s.slot}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Assign table ({availability?.availableTables.length ?? 0} free)
              <select
                value={selectedTableId}
                onChange={(e) => setSelectedTableId(e.target.value)}
              >
                {availability?.availableTables.length ? (
                  availability.availableTables.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.tableCode} ({t.capacity} seats · {t.zone})
                    </option>
                  ))
                ) : (
                  <option value="">No table available</option>
                )}
              </select>
            </label>
            <label className="full">
              Special requests
              <input
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Optional seating/occasion notes"
              />
            </label>
          </div>
          <div className="modal-actions-row">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy || !selectedTableId}>
              {busy ? "Reserving..." : "Confirm reservation"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function MenuManagement({
  categories,
  menuItems,
  customizations,
  canEditDetails,
  session,
}: {
  categories: MenuCategory[];
  menuItems: MenuItem[];
  customizations: CustomizationGroup[];
  canEditDetails: boolean;
  session: AuthSession;
}) {
  const [selectedCat, setSelectedCat] = useState("All");
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState<MenuItem | "new" | null>(null);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  const filtered = menuItems.filter(
    (d) =>
      (selectedCat === "All" || d.categoryName.toLowerCase() === selectedCat.toLowerCase()) &&
      (d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.categoryName.toLowerCase().includes(search.toLowerCase())),
  );

  const handleToggle = async (item: MenuItem) => {
    setError("");
    try {
      await toggleMenuItemAvailability(item);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update availability.");
    }
  };

  const handleSyncStarterMenu = async () => {
    setSyncing(true);
    setError("");
    try {
      await seedSampleDatabase({
        uid: session.uid,
        name: session.displayName,
        role: session.role,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sync starter menu.");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Menu catalogue</h2>
          <p>
            Availability changes reflect immediately on the customer menu.
            {!canEditDetails && " (Cashiers can toggle availability; Managers/Admins can edit dishes.)"}
          </p>
        </div>
        {canEditDetails && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {menuItems.length < 34 && (
              <Button variant="outline" disabled={syncing} onClick={() => void handleSyncStarterMenu()}>
                {syncing ? "Syncing 34 dishes..." : "Sync 34-item menu"}
              </Button>
            )}
            <Button onClick={() => setEditingItem("new")}>
              <Icon name="plus" /> Add menu item
            </Button>
          </div>
        )}
      </div>
      {error && (
        <div className="auth-error-box" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}
      <div className="menu-admin-layout">
        <aside className="panel category-admin">
          <h3>Categories</h3>
          <button
            className={selectedCat === "All" ? "active" : ""}
            onClick={() => setSelectedCat("All")}
          >
            All items <span>{menuItems.length}</span>
          </button>
          {categories.map((c) => (
            <button
              className={selectedCat === c.name ? "active" : ""}
              key={c.id}
              onClick={() => setSelectedCat(c.name)}
            >
              {c.name}
              <span>{menuItems.filter((m) => m.categoryName === c.name).length}</span>
            </button>
          ))}
          {canEditDetails && (
            <Button variant="ghost" onClick={() => setCatModalOpen(true)}>
              <Icon name="plus" /> Add category
            </Button>
          )}
        </aside>
        <section className="panel">
          <div className="table-tools">
            <div className="search">
              <Icon name="search" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu items"
              />
            </div>
            <span>{filtered.length} dishes</span>
          </div>
          <div className="menu-admin-list">
            {filtered.map((d) => (
              <article key={d.id}>
                <div
                  className="admin-dish-img"
                  style={formatDishImageStyle(d.imageUrl, d.imagePosition)}
                ></div>
                <div>
                  <span className={d.isVeg ? "veg-dot" : "veg-dot nonveg"}></span>
                  <b>{d.name}</b>
                  <small>{d.categoryName}</small>
                </div>
                <strong>₹{d.price}</strong>
                <label className="switch" title="Toggle item availability">
                  <input
                    type="checkbox"
                    checked={d.isAvailable}
                    onChange={() => void handleToggle(d)}
                  />
                  <i></i>
                </label>
                <Badge tone={d.isAvailable ? "success" : "neutral"}>
                  {d.isAvailable ? "Available" : "Unavailable"}
                </Badge>
                {canEditDetails ? (
                  <button
                    type="button"
                    title="Edit menu item"
                    onClick={() => setEditingItem(d)}
                  >
                    Edit
                  </button>
                ) : (
                  <span></span>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>

      {editingItem && (
        <MenuItemModal
          item={editingItem === "new" ? null : editingItem}
          categories={categories}
          customizations={customizations}
          close={() => setEditingItem(null)}
        />
      )}

      {catModalOpen && (
        <CategoryModal
          nextOrder={categories.length + 1}
          close={() => setCatModalOpen(false)}
        />
      )}
    </main>
  );
}

function MenuItemModal({
  item,
  categories,
  customizations,
  close,
}: {
  item: MenuItem | null;
  categories: MenuCategory[];
  customizations: CustomizationGroup[];
  close: () => void;
}) {
  const [name, setName] = useState(item?.name || "");
  const [categoryId, setCategoryId] = useState(item?.categoryId || categories[0]?.id || "cat_indian");
  const [price, setPrice] = useState(String(item?.price ?? 220));
  const [description, setDescription] = useState(item?.description || "");
  const [isVeg, setIsVeg] = useState(item?.isVeg ?? true);
  const [isAvailable, setIsAvailable] = useState(item?.isAvailable ?? true);
  const [isPopular, setIsPopular] = useState(item?.isPopular ?? false);
  const [imageUrl, setImageUrl] = useState(item?.imageUrl || "/assets/dineease-hero.png");
  const [customizationIds, setCustomizationIds] = useState<string[]>(
    item?.customizationIds || ["cust_spice"],
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    try {
      const compressed = await compressFoodImage(file);
      setImageUrl(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.id === categoryId);
    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice < 0) {
      setError("Enter a valid price.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await saveMenuItem(
        {
          id: item?.id || makeId("dish"),
          name: name.trim(),
          categoryId,
          categoryName: cat?.name || "Indian",
          description: description.trim(),
          price: numPrice,
          isVeg,
          isAvailable,
          isPopular,
          imageUrl,
          imagePosition: item?.imagePosition || "center center",
          customizationIds,
          isSample: false,
        },
        !item,
      );
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save dish.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="dialog dialog-wide" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close modal">
          <Icon name="close" />
        </button>
        <h2>{item ? `Edit ${item.name}` : "Add menu item"}</h2>
        <p>Saves directly to Firestore and updates customer menu immediately.</p>
        {error && <div className="auth-error-box">{error}</div>}
        <form onSubmit={(e) => void handleSubmit(e)}>
          <div className="field-grid">
            <label>
              Dish name
              <input required value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Category
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Price (₹)
              <input
                type="number"
                required
                min={0}
                max={100000}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <label>
              Dietary indicator
              <select
                value={isVeg ? "veg" : "nonveg"}
                onChange={(e) => setIsVeg(e.target.value === "veg")}
              >
                <option value="veg">Vegetarian</option>
                <option value="nonveg">Non-Vegetarian</option>
              </select>
            </label>
            <label className="full">
              Description
              <textarea
                required
                maxLength={400}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>
            <div className="full">
              <span style={{ display: "block", marginBottom: 6 }}>
                Dish photography preset (or upload a custom photo)
              </span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                {[
                  ["Indian Curries", "/assets/dish_indian_makhani.jpg"],
                  ["Indo-Chinese", "/assets/dish_chinese_wok.jpg"],
                  ["Continental", "/assets/dish_continental_bistro.jpg"],
                  ["Tandoor & Starters", "/assets/dish_tandoor_platter.jpg"],
                  ["Breads", "/assets/dish_naan_breads.jpg"],
                  ["Desserts & Coolers", "/assets/dish_sweets_coolers.jpg"],
                ].map(([label, url]) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setImageUrl(url)}
                    style={{
                      border: imageUrl === url ? "1.5px solid var(--green)" : "1px solid var(--line)",
                      background: imageUrl === url ? "#e9f3ee" : "#fff",
                      color: imageUrl === url ? "var(--green)" : "var(--ink)",
                      borderRadius: 7,
                      padding: "5px 10px",
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => void handleImageFile(e)} />
            </div>
          </div>

          <div style={{ display: "flex", gap: 18, margin: "12px 0", fontSize: 12 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 6, margin: 0 }}>
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
                style={{ width: 16, height: 16, margin: 0 }}
              />
              Available for ordering
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6, margin: 0 }}>
              <input
                type="checkbox"
                checked={isPopular}
                onChange={(e) => setIsPopular(e.target.checked)}
                style={{ width: 16, height: 16, margin: 0 }}
              />
              Mark as Popular / Bestseller
            </label>
          </div>

          <div style={{ margin: "12px 0", fontSize: 12 }}>
            <b>Customizations</b>
            <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
              {customizations.map((cg) => (
                <label
                  key={cg.id}
                  style={{ display: "flex", alignItems: "center", gap: 6, margin: 0 }}
                >
                  <input
                    type="checkbox"
                    checked={customizationIds.includes(cg.id)}
                    onChange={() =>
                      setCustomizationIds((prev) =>
                        prev.includes(cg.id) ? prev.filter((x) => x !== cg.id) : [...prev, cg.id],
                      )
                    }
                    style={{ width: 16, height: 16, margin: 0 }}
                  />
                  {cg.name}
                </label>
              ))}
            </div>
          </div>

          <div className="modal-actions-row">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save menu item"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CategoryModal({ nextOrder, close }: { nextOrder: number; close: () => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await saveMenuCategory({
        id: makeId("cat"),
        name: name.trim(),
        description: description.trim(),
        sortOrder: nextOrder,
        active: true,
      });
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="dialog" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close modal">
          <Icon name="close" />
        </button>
        <h2>Add menu category</h2>
        <p>Organize your Indian, Chinese, Continental or seasonal specials.</p>
        {error && <div className="auth-error-box">{error}</div>}
        <form onSubmit={(e) => void handleSubmit(e)}>
          <label>
            Category name
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Tandoor Specials" />
          </label>
          <label>
            Description
            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" />
          </label>
          <div className="modal-actions-row">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save category"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Customers({
  customers,
  orders,
  reservations,
}: {
  customers: CustomerRecord[];
  orders: OrderRecord[];
  reservations: ReservationRecord[];
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CustomerRecord | null>(null);

  const filtered = customers.filter(
    (c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      (c.email || "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer records"
          />
        </div>
        <button className="filter-button">{filtered.length} customer records</button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Orders</th>
                <th>Reservations</th>
                <th>Last activity</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 24, color: "var(--muted)" }}>
                    No customer profiles yet. Profiles are created automatically on sign-up or order checkout.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} onClick={() => setSelected(c)}>
                    <td>
                      <b>{c.fullName}</b>
                      <small>{c.email || "No email provided"}</small>
                    </td>
                    <td>{c.phone}</td>
                    <td>{c.totalOrders}</td>
                    <td>{c.totalReservations}</td>
                    <td>{formatTimestamp(c.lastActivityAt || c.createdAt)}</td>
                    <td>
                      <Icon name="chevron" size={16} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" onMouseDown={() => setSelected(null)}>
          <div className="dialog dialog-wide" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <Icon name="close" />
            </button>
            <h2>{selected.fullName}</h2>
            <p>
              {selected.phone}
              {selected.email ? ` · ${selected.email}` : ""}
            </p>
            <h3 style={{ fontSize: 13, marginTop: 18 }}>Matching Orders</h3>
            <div className="history-list" style={{ marginBottom: 16 }}>
              {orders
                .filter(
                  (o) =>
                    (selected.uid && o.customerUid === selected.uid) ||
                    o.customerPhone === selected.phone,
                )
                .slice(0, 5)
                .map((o) => (
                  <article key={o.id}>
                    <div>
                      <b>#{o.orderRef}</b>
                      <p>{o.itemsSummary}</p>
                    </div>
                    <span>
                      ₹{o.total}
                      <small>{o.status}</small>
                    </span>
                  </article>
                ))}
              {orders.filter(
                (o) =>
                  (selected.uid && o.customerUid === selected.uid) ||
                  o.customerPhone === selected.phone,
              ).length === 0 && (
                <p style={{ padding: 14, fontSize: 11, color: "var(--muted)", margin: 0 }}>
                  No linked orders found.
                </p>
              )}
            </div>
            <h3 style={{ fontSize: 13 }}>Matching Reservations</h3>
            <div className="history-list">
              {reservations
                .filter(
                  (r) =>
                    (selected.uid && r.customerUid === selected.uid) ||
                    r.customerPhone === selected.phone,
                )
                .slice(0, 5)
                .map((r) => (
                  <article key={r.id}>
                    <div>
                      <b>#{r.reservationRef}</b>
                      <p>
                        {r.date} {r.timeLabel} · {r.partySize} guests ({r.tableCode})
                      </p>
                    </div>
                    <Badge tone={reservationTone(r.status)}>{r.status}</Badge>
                  </article>
                ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StaffSettings({ session }: { session: AuthSession }) {
  const initials =
    session.displayName
      .split(" ")
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase())
      .join("") || "ST";

  return (
    <main className="ops-content">
      <div className="settings-grid">
        <section className="panel profile-card">
          <div className="avatar">{initials}</div>
          <h2>{session.displayName}</h2>
          <p>{session.role}</p>
          <Badge tone="success">Active account</Badge>
        </section>
        <section className="panel settings-form">
          <h2>Staff profile &amp; role security</h2>
          <div className="field-grid">
            <label>
              Full name
              <input value={session.displayName} readOnly />
            </label>
            <label>
              Email
              <input value={session.email} readOnly />
            </label>
            <label>
              Assigned role
              <input value={session.role} readOnly />
            </label>
            <label>
              Email verified
              <input value={session.emailVerified ? "Verified" : "Unverified"} readOnly />
            </label>
          </div>
          <hr />
          <h2>Operational permissions</h2>
          <p>
            Roles and access permissions are managed centrally by the restaurant Administrator in
            the Admin Console → Users &amp; Roles.
          </p>
        </section>
      </div>
    </main>
  );
}
