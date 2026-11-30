import { useEffect, useState } from "react";
import { AppShell, Badge, Button, Icon, RoleLogin } from "../components/SharedUI";
import {
  formatTimestamp,
  getOrderItemsForOrder,
  kitchenAdvanceOrder,
  markNotificationRead,
  subscribeAllOrders,
  subscribeNotifications,
  toMillis,
} from "../services/firestoreService";
import type {
  AuthSession,
  KitchenPage,
  NotificationRecord,
  OrderItemRecord,
  OrderRecord,
  Portal,
} from "../types";

function formatElapsed(ts: unknown): string {
  const ms = toMillis(ts);
  if (!ms) return "Just now";
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m`;
}

function formatPrepDuration(preparingAt?: string, readyAt?: string): string {
  if (!preparingAt || !readyAt) return "—";
  const start = Date.parse(preparingAt);
  const end = Date.parse(readyAt);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return "—";
  const mins = Math.max(1, Math.round((end - start) / 60000));
  return `${mins} min`;
}

export function KitchenPortal({
  switchPortal,
  session,
  authLoading,
}: {
  switchPortal: (p: Portal) => void;
  session: AuthSession | null;
  authLoading: boolean;
}) {
  const allowedRoles = ["Administrator", "Restaurant Manager", "Kitchen Staff"];
  const authorized = Boolean(session && allowedRoles.includes(session.role));

  const [page, setPage] = useState<KitchenPage>("board");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    if (!authorized || !session) return;
    const unsubOrders = subscribeAllOrders(setOrders);
    const unsubNotifs = subscribeNotifications("Kitchen", session.uid, setNotifications);
    return () => {
      unsubOrders();
      unsubNotifs();
    };
  }, [authorized, session]);

  if (!authorized || !session) {
    return (
      <RoleLogin
        title="Kitchen display"
        description="Sign in with Kitchen Staff, Manager, or Administrator credentials to view confirmed orders."
        requiredRoles={allowedRoles}
        session={session}
        authLoading={authLoading}
        onBack={() => switchPortal("customer")}
      />
    );
  }

  // Kitchen ONLY receives staff-confirmed orders (never unconfirmed "Placed" orders)
  const confirmedOrders = orders.filter((o) => o.status === "Confirmed");
  const preparingOrders = orders.filter((o) => o.status === "Preparing");
  const readyOrders = orders.filter((o) => o.status === "Ready for Pickup");
  const completedOrders = orders.filter((o) => o.status === "Completed");

  const handleAdvance = async (
    order: OrderRecord,
    nextStatus: "Preparing" | "Ready for Pickup" | "Completed",
  ) => {
    setErrorMsg("");
    setBusyId(order.id);
    try {
      await kitchenAdvanceOrder(order, nextStatus, {
        uid: session.uid,
        name: session.displayName,
        role: session.role,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to advance order.");
    } finally {
      setBusyId("");
    }
  };

  return (
    <AppShell
      portal="kitchen"
      page={page}
      setPage={(p) => setPage(p as KitchenPage)}
      switchPortal={switchPortal}
      session={session}
      notifications={notifications}
      onMarkNotificationRead={(id) => void markNotificationRead(id)}
    >
      {page === "board" ? (
        <main className="kitchen-content">
          {errorMsg && (
            <div className="auth-error-box" style={{ marginBottom: 14 }}>
              {errorMsg}
            </div>
          )}
          <div className="kitchen-summary">
            <span>
              <i className="dot new"></i>New confirmed <b>{confirmedOrders.length}</b>
            </span>
            <span>
              <i className="dot prep"></i>Preparing <b>{preparingOrders.length}</b>
            </span>
            <span>
              <i className="dot ready"></i>Ready <b>{readyOrders.length}</b>
            </span>
            <small>Showing staff-confirmed orders only · Real-time Firestore</small>
          </div>
          <div className="kanban">
            {(
              [
                { key: "new", label: "New confirmed", rows: confirmedOrders, next: "Preparing" },
                { key: "preparing", label: "Preparing", rows: preparingOrders, next: "Ready for Pickup" },
                { key: "ready", label: "Ready for pickup", rows: readyOrders, next: "Completed" },
              ] as const
            ).map((col) => (
              <section className={`kanban-column ${col.key}`} key={col.key}>
                <header>
                  <h2>{col.label}</h2>
                  <span>{col.rows.length}</span>
                </header>
                <div>
                  {col.rows.length === 0 ? (
                    <div style={{ padding: "24px 12px", textAlign: "center", fontSize: 11, color: "var(--muted)" }}>
                      No orders in {col.label.toLowerCase()}.
                    </div>
                  ) : (
                    col.rows.map((order) => (
                      <KitchenCard
                        key={order.id}
                        order={order}
                        colKey={col.key}
                        busy={busyId === order.id}
                        advance={() => void handleAdvance(order, col.next)}
                      />
                    ))
                  )}
                </div>
              </section>
            ))}
          </div>
        </main>
      ) : (
        <KitchenHistory orders={completedOrders} />
      )}
    </AppShell>
  );
}

function KitchenCard({
  order,
  colKey,
  busy,
  advance,
}: {
  order: OrderRecord;
  colKey: "new" | "preparing" | "ready";
  busy: boolean;
  advance: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [lineItems, setLineItems] = useState<OrderItemRecord[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);

  const toggleDetails = async () => {
    const next = !open;
    setOpen(next);
    if (next && lineItems.length === 0) {
      setLoadingItems(true);
      try {
        const items = await getOrderItemsForOrder(order.id);
        setLineItems(items);
      } catch {
        // Fallback to itemsSummary if sample order doesn't have orderItems docs
      } finally {
        setLoadingItems(false);
      }
    }
  };

  return (
    <article className="kitchen-card">
      <header>
        <div>
          <h3>
            #{order.orderRef} {order.isSample && <Badge tone="neutral">Sample</Badge>}
          </h3>
          <span>
            {order.mode}
            {order.tableNumber ? ` · ${order.tableNumber}` : ""}
          </span>
        </div>
        <div>
          <b>{formatElapsed(order.confirmedAt || order.createdAt)}</b>
          <small>elapsed</small>
        </div>
      </header>
      <div className="kitchen-items">
        {lineItems.length > 0 ? (
          lineItems.map((item) => (
            <p key={item.id}>
              {item.qty}× {item.menuItemName}
              {(item.spiceLevel || (item.addons && item.addons.length > 0) || item.note) && (
                <small style={{ display: "block", fontWeight: 400, color: "var(--muted)", marginTop: 2 }}>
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
          ))
        ) : (
          order.itemsSummary.split(",").map((part, idx) => <p key={idx}>{part.trim()}</p>)
        )}
      </div>
      {(order.orderNote || order.cancellationStatus === "Requested") && (
        <div className="kitchen-note">
          <b>{order.cancellationStatus === "Requested" ? "Cancellation requested" : "Kitchen note"}</b>
          <p>
            {order.cancellationStatus === "Requested"
              ? `Customer requested cancellation: ${order.cancellationReason || "Pending staff review"}`
              : order.orderNote}
          </p>
        </div>
      )}
      <footer>
        <button type="button" onClick={() => void toggleDetails()}>
          {open ? "Hide details" : loadingItems ? "Loading..." : "View details"}
        </button>
        <Button disabled={busy} onClick={advance}>
          {busy
            ? "Updating..."
            : colKey === "new"
              ? "Start preparation"
              : colKey === "preparing"
                ? "Mark ready"
                : "Complete order"}{" "}
          <Icon name="arrow" />
        </Button>
      </footer>
      {open && (
        <div className="kitchen-expanded">
          <span>Confirmed {formatTimestamp(order.confirmedAt || order.createdAt)}</span>
          <span>{order.paymentStatus}</span>
          <span>By {order.confirmedBy || "Staff"}</span>
        </div>
      )}
    </article>
  );
}

function KitchenHistory({ orders }: { orders: OrderRecord[] }) {
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Completed orders</h2>
          <p>Live preparation and hand-off timestamps recorded in Firestore.</p>
        </div>
        <Button variant="outline">
          <Icon name="calendar" /> {orders.length} completed
        </Button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Items</th>
                <th>Started</th>
                <th>Ready</th>
                <th>Prep time</th>
                <th>Completed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", padding: 28, color: "var(--muted)" }}>
                    No completed orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <b>#{o.orderRef}</b>
                      <small>{o.mode}</small>
                    </td>
                    <td>{o.itemsSummary}</td>
                    <td>{o.preparingAt ? formatTimestamp(o.preparingAt) : "—"}</td>
                    <td>{o.readyAt ? formatTimestamp(o.readyAt) : "—"}</td>
                    <td>
                      <b>{formatPrepDuration(o.preparingAt, o.readyAt)}</b>
                    </td>
                    <td>{o.completedAt ? formatTimestamp(o.completedAt) : formatTimestamp(o.updatedAt)}</td>
                    <td>
                      <Badge tone="success">Completed</Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
