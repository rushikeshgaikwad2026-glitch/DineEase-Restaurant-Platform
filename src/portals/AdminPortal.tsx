import React, { useEffect, useState } from "react";
import {
  AppShell,
  Badge,
  Button,
  Icon,
  KpiCard,
  PanelHead,
  RoleLogin,
} from "../components/SharedUI";
import { OrderTable, reservationTone } from "./StaffPortal";
import {
  createOrUpdateStaffInvite,
  deleteStaffInvite,
  formatTimestamp,
  markNotificationRead,
  saveRestaurantSettings,
  saveRestaurantTable,
  seedSampleDatabase,
  subscribeActivityLogs,
  subscribeAllOrders,
  subscribeAllPayments,
  subscribeAllReservations,
  subscribeCustomers,
  subscribeNotifications,
  subscribeStaff,
  subscribeStaffInvites,
  toMillis,
  updateStaffMemberRole,
} from "../services/firestoreService";
import type {
  ActivityLogRecord,
  AdminPage,
  AuthSession,
  CustomerRecord,
  MenuItem,
  NotificationRecord,
  OrderRecord,
  PaymentRecord,
  Portal,
  ReservationRecord,
  RestaurantSettings,
  RestaurantTable,
  StaffInvite,
  StaffMember,
  StaffRole,
} from "../types";

export function AdminPortal({
  switchPortal,
  session,
  authLoading,
  menuItems,
  tables,
  settings,
  catalogFromFirestore,
}: {
  switchPortal: (p: Portal) => void;
  session: AuthSession | null;
  authLoading: boolean;
  menuItems: MenuItem[];
  tables: RestaurantTable[];
  settings: RestaurantSettings;
  catalogFromFirestore: boolean;
}) {
  const allowedRoles = ["Administrator"];
  const authorized = Boolean(session && allowedRoles.includes(session.role));

  const [page, setPage] = useState<AdminPage>("overview");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [invites, setInvites] = useState<StaffInvite[]>([]);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [reportTab, setReportTab] = useState("Daily Sales");
  const [seeding, setSeeding] = useState(false);
  const [seedNotice, setSeedNotice] = useState("");

  useEffect(() => {
    if (!authorized || !session) return;
    const u1 = subscribeAllOrders(setOrders);
    const u2 = subscribeAllReservations(setReservations);
    const u3 = subscribeAllPayments(setPayments);
    const u4 = subscribeStaff(setStaff);
    const u5 = subscribeStaffInvites(setInvites);
    const u6 = subscribeCustomers(setCustomers);
    const u7 = subscribeActivityLogs(setLogs);
    const u8 = subscribeNotifications("Admin", session.uid, setNotifications);
    return () => {
      u1();
      u2();
      u3();
      u4();
      u5();
      u6();
      u7();
      u8();
    };
  }, [authorized, session]);

  if (!authorized || !session) {
    return (
      <RoleLogin
        title="Management console"
        description="Restricted to verified Administrator accounts for user roles, reporting and configuration."
        requiredRoles={allowedRoles}
        session={session}
        authLoading={authLoading}
        onBack={() => switchPortal("customer")}
      />
    );
  }

  const handleSeed = async () => {
    setSeeding(true);
    setSeedNotice("");
    try {
      const res = await seedSampleDatabase({
        uid: session.uid,
        name: session.displayName,
        role: session.role,
      });
      setSeedNotice(
        res.seededCount > 0
          ? `Seeded ${res.seededCount} starter records into Firestore (marked as sample data).`
          : "Firestore collections already contain data — no duplicates were added.",
      );
    } catch (err) {
      setSeedNotice(err instanceof Error ? err.message : "Failed to seed sample data.");
    } finally {
      setSeeding(false);
    }
  };

  return (
    <AppShell
      portal="admin"
      page={page}
      setPage={(p) => setPage(p as AdminPage)}
      switchPortal={switchPortal}
      session={session}
      notifications={notifications}
      onMarkNotificationRead={(id) => void markNotificationRead(id)}
    >
      {!catalogFromFirestore && (
        <div className="admin-seed-banner">
          <div>
            <b>Firestore catalog &amp; tables are empty</b>
            <span>
              Initialize the 8 menu categories, 12 dishes, 20 configurable tables, and starter
              sample records in Firestore so customers and staff see live persisted data.
            </span>
          </div>
          <Button disabled={seeding} onClick={() => void handleSeed()}>
            {seeding ? "Seeding..." : "Initialize Firestore Dataset"}
          </Button>
        </div>
      )}
      {seedNotice && (
        <div className="info-note" style={{ margin: "14px 30px 0" }}>
          {seedNotice}
        </div>
      )}

      {page === "overview" && (
        <AdminOverview
          orders={orders}
          reservations={reservations}
          payments={payments}
          menuItems={menuItems}
          tables={tables}
          go={(p, tab) => {
            if (tab) setReportTab(tab);
            setPage(p);
          }}
        />
      )}
      {page === "users" && (
        <UserRoles
          session={session}
          staff={staff}
          invites={invites}
          customerCount={customers.length}
        />
      )}
      {page === "reports" && (
        <Reports
          activeTab={reportTab}
          setActiveTab={setReportTab}
          orders={orders}
          reservations={reservations}
          payments={payments}
        />
      )}
      {page === "configuration" && (
        <Configuration
          session={session}
          settings={settings}
          tables={tables}
          onSeed={() => void handleSeed()}
          seeding={seeding}
        />
      )}
      {page === "activity" && <Activity logs={logs} />}
    </AppShell>
  );
}

function AdminOverview({
  orders,
  reservations,
  payments,
  menuItems,
  tables,
  go,
}: {
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  payments: PaymentRecord[];
  menuItems: MenuItem[];
  tables: RestaurantTable[];
  go: (p: AdminPage, reportTab?: string) => void;
}) {
  const [excludeSample, setExcludeSample] = useState(false);
  const scopedOrders = excludeSample ? orders.filter((o) => !o.isSample) : orders;
  const scopedRes = excludeSample ? reservations.filter((r) => !r.isSample) : reservations;
  const scopedPay = excludeSample ? payments.filter((p) => !p.isSample) : payments;

  const validOrders = scopedOrders.filter((o) => !["Rejected", "Cancelled"].includes(o.status));
  const totalRevenue = validOrders.reduce((s, o) => s + Number(o.total || 0), 0);
  const aov = validOrders.length ? Math.round(totalRevenue / validOrders.length) : 0;

  const cancelledCount = scopedOrders.filter((o) =>
    ["Rejected", "Cancelled"].includes(o.status),
  ).length;
  const cancelRate = scopedOrders.length
    ? ((cancelledCount / scopedOrders.length) * 100).toFixed(1)
    : "0.0";

  const activeTablesCount = Math.max(1, tables.filter((t) => t.active).length || 20);
  const activeResCount = scopedRes.filter((r) =>
    ["Confirmed", "Seated", "Completed"].includes(r.status),
  ).length;
  const utilization = Math.min(100, Math.round((activeResCount / activeTablesCount) * 100));

  const digitalPay = scopedPay.filter((p) => p.method !== "Cash at Restaurant");
  const paySuccessRate = digitalPay.length
    ? (
        (digitalPay.filter((p) => p.status === "Simulated Paid").length / digitalPay.length) *
        100
      ).toFixed(1)
    : "100.0";

  // 7-Day sales series
  const dailyRevenue = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    const rev = validOrders
      .filter((o) => {
        const ms = toMillis(o.createdAt);
        if (!ms) return i === 6 && o.isSample;
        return new Date(ms).toISOString().slice(0, 10) === key;
      })
      .reduce((s, o) => s + Number(o.total || 0), 0);
    return { label, rev };
  });
  const maxRev = Math.max(500, ...dailyRevenue.map((d) => d.rev));
  const svgPoints = dailyRevenue.map((d, idx) => {
    const x = Math.round((idx / 6) * 700);
    const y = Math.round(170 - (d.rev / maxRev) * 140);
    return `${x},${y}`;
  });
  const linePath = `M${svgPoints.join(" L")}`;
  const areaPath = `${linePath} L700,190 L0,190 Z`;

  // Order status breakdown for dynamic donut
  const totalCount = Math.max(1, scopedOrders.length);
  const pctCompleted = Math.round(
    (scopedOrders.filter((o) => o.status === "Completed").length / totalCount) * 100,
  );
  const pctPreparing = Math.round(
    (scopedOrders.filter((o) => ["Preparing", "Ready for Pickup"].includes(o.status)).length /
      totalCount) *
      100,
  );
  const pctPending = Math.round(
    (scopedOrders.filter((o) => ["Placed", "Confirmed"].includes(o.status)).length / totalCount) *
      100,
  );
  const pctCancelled = Math.max(0, 100 - pctCompleted - pctPreparing - pctPending);

  const s1 = pctCompleted;
  const s2 = s1 + pctPreparing;
  const s3 = s2 + pctPending;
  const donutGradient =
    scopedOrders.length === 0
      ? "conic-gradient(#eef0ed 0 100%)"
      : `conic-gradient(var(--green) 0 ${s1}%, var(--blue) ${s1}% ${s2}%, var(--saffron) ${s2}% ${s3}%, #d9dedb ${s3}% 100%)`;

  // Category breakdown estimated from matching item names in orders
  const catNames = ["Indian", "Chinese", "Continental", "Breads", "Desserts"];
  const catRevenue = catNames.map((cat) => {
    const catDishes = menuItems.filter((m) => m.categoryName.toLowerCase() === cat.toLowerCase());
    const rev = validOrders.reduce((sum, o) => {
      const matched = catDishes.some((d) =>
        o.itemsSummary.toLowerCase().includes(d.name.toLowerCase()),
      );
      return sum + (matched ? Math.round(o.total * 0.6) : 0);
    }, 0);
    return { cat, rev };
  });
  const maxCatRev = Math.max(100, ...catRevenue.map((c) => c.rev));

  return (
    <main className="ops-content">
      <div className="welcome-row">
        <div>
          <h2>Business at a glance</h2>
          <p>
            Live Firestore analytics for The Urban Tadka ·{" "}
            {excludeSample ? "Live transactions only" : "Including flagged sample records"}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setExcludeSample((v) => !v)}
        >
          <Icon name="report" />{" "}
          {excludeSample ? "Showing: Live only" : "Showing: Live + Sample"}
        </Button>
      </div>

      <div className="kpi-grid admin-kpis">
        <KpiCard
          label="Total orders"
          value={String(scopedOrders.length)}
          delta={`${orders.filter((o) => !o.isSample).length} live customer orders`}
          icon="order"
        />
        <KpiCard
          label="Total revenue"
          value={`₹${totalRevenue.toLocaleString("en-IN")}`}
          delta="Test payment mode"
          icon="report"
        />
        <KpiCard
          label="Average order value"
          value={`₹${aov}`}
          delta={`${validOrders.length} active/completed orders`}
          icon="cart"
          tone="blue"
        />
        <KpiCard
          label="Reservation utilization"
          value={`${utilization}%`}
          delta={`${activeResCount} bookings / ${activeTablesCount} tables`}
          icon="calendar"
          tone="amber"
        />
        <KpiCard
          label="Cancellation rate"
          value={`${cancelRate}%`}
          delta={`${cancelledCount} rejected/cancelled`}
          icon="close"
        />
        <KpiCard
          label="Payment simulation rate"
          value={`${paySuccessRate}%`}
          delta={`${digitalPay.length} digital test payments`}
          icon="check"
        />
      </div>

      <div className="dashboard-grid admin-charts">
        <section className="panel chart-panel wide">
          <PanelHead title="Daily sales trend" link="Last 7 days" />
          <div className="sales-chart">
            <div className="chart-legend">
              <span>
                <i></i>Revenue
              </span>
              <b>
                ₹{dailyRevenue.reduce((s, d) => s + d.rev, 0).toLocaleString("en-IN")}{" "}
                <small>last 7 days</small>
              </b>
            </div>
            <svg viewBox="0 0 700 190" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#173f35" stopOpacity=".2" />
                  <stop offset="1" stopColor="#173f35" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={areaPath} fill="url(#fade)" />
              <path d={linePath} fill="none" stroke="#173f35" strokeWidth="3" />
            </svg>
            <div className="x-labels">
              {dailyRevenue.map((d) => (
                <span key={d.label}>{d.label}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="panel">
          <PanelHead title="Order status" link="All scoped orders" />
          <div className="donut-wrap">
            <div className="donut" style={{ background: donutGradient }}>
              <span>
                <b>{scopedOrders.length}</b>
                <small>orders</small>
              </span>
            </div>
            <div className="legend">
              {[
                ["Completed", `${pctCompleted}%`],
                ["Preparing / Ready", `${pctPreparing}%`],
                ["Placed / Confirmed", `${pctPending}%`],
                ["Cancelled / Rejected", `${pctCancelled}%`],
              ].map((x, i) => (
                <p key={x[0]}>
                  <i className={`l${i}`}></i>
                  <span>{x[0]}</span>
                  <b>{x[1]}</b>
                </p>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="dashboard-grid lower">
        <section className="panel">
          <PanelHead title="Estimated revenue by category" link="Menu attribution" />
          <div className="horizontal-bars">
            {catRevenue.map((c) => (
              <div key={c.cat}>
                <span>{c.cat}</span>
                <i>
                  <em style={{ width: `${Math.max(4, Math.round((c.rev / maxCatRev) * 100))}%` }}></em>
                </i>
                <b>₹{c.rev.toLocaleString("en-IN")}</b>
              </div>
            ))}
          </div>
        </section>

        <section className="panel report-links">
          <PanelHead title="Reports" link="View all" onClick={() => go("reports")} />
          {[
            { label: "Daily sales report", tab: "Daily Sales", icon: "report" },
            { label: "Reservation report", tab: "Reservations", icon: "calendar" },
            { label: "Kitchen performance", tab: "Kitchen Performance", icon: "clock" },
          ].map((r) => (
            <button key={r.label} onClick={() => go("reports", r.tab)}>
              <span>
                <Icon name={r.icon} />
              </span>
              <p>
                <b>{r.label}</b>
                <small>Live Firestore report</small>
              </p>
              <Icon name="chevron" />
            </button>
          ))}
        </section>
      </div>
    </main>
  );
}

function UserRoles({
  session,
  staff,
  invites,
  customerCount,
}: {
  session: AuthSession;
  staff: StaffMember[];
  invites: StaffInvite[];
  customerCount: number;
}) {
  const [modal, setModal] = useState(false);
  const [matrixRole, setMatrixRole] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  // Invite form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<StaffRole>("Restaurant Manager");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const rolePermissions: Record<string, string[]> = {
    Administrator: [
      "Full system & configuration access",
      "Provision & revoke staff role invitations",
      "View all financial, sales, and activity audit reports",
      "Manage menu, tables, orders, and reservations",
    ],
    "Restaurant Manager": [
      "Manage menu items, categories & customizations",
      "Manage all orders, cancellations & reservations",
      "Access kitchen board & operational alerts",
    ],
    Cashier: [
      "Confirm or reject incoming orders & walk-in orders",
      "Seat, complete, cancel, or mark No-Show on reservations",
      "Toggle menu item availability",
    ],
    "Kitchen Staff": [
      "View staff-confirmed orders only on Kitchen Display Board",
      "Update kitchen status (Preparing → Ready for Pickup → Completed)",
    ],
    Customer: [
      "Browse menu, place takeaway/dine-in orders & reserve tables",
      "Track live order status & request cancellations",
      "Modify/cancel personal reservations up to 2 hours prior",
    ],
  };

  const countFor = (r: string) => {
    if (r === "Customer") return String(customerCount);
    return String(staff.filter((s) => s.role === r && s.active).length);
  };

  const filteredStaff = staff.filter(
    (s) =>
      (roleFilter === "All" || s.role === roleFilter) &&
      (s.fullName.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())),
  );

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await createOrUpdateStaffInvite({ email, fullName, role, active: true }, session.uid);
      setFullName("");
      setEmail("");
      setModal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create invite.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Users &amp; role access</h2>
          <p>
            Admin-provisioned role control. Public sign-up always defaults to Customer and cannot
            self-elevate.
          </p>
        </div>
        <Button onClick={() => setModal(true)}>
          <Icon name="plus" /> Provision staff invite
        </Button>
      </div>

      <div className="role-cards">
        {[
          ["Administrator", "Full system access"],
          ["Restaurant Manager", "Operations & menu"],
          ["Cashier", "Orders & reservations"],
          ["Kitchen Staff", "Kitchen board"],
          ["Customer", "Customer portal"],
        ].map(([rName, rDesc]) => (
          <article key={rName}>
            <span>
              <Icon name="users" />
            </span>
            <b>{countFor(rName)}</b>
            <h3>{rName}</h3>
            <p>{rDesc}</p>
            <button type="button" onClick={() => setMatrixRole(rName)}>
              View permissions
            </button>
          </article>
        ))}
      </div>

      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="table-tools">
          <div className="search">
            <Icon name="search" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search staff members"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            style={{
              height: 34,
              border: "1px solid var(--line)",
              borderRadius: 7,
              padding: "0 10px",
              fontSize: 11,
            }}
          >
            <option value="All">All roles</option>
            <option value="Administrator">Administrator</option>
            <option value="Restaurant Manager">Restaurant Manager</option>
            <option value="Cashier">Cashier</option>
            <option value="Kitchen Staff">Kitchen Staff</option>
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Staff member</th>
                <th>Role</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Manage</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((u) => (
                <tr key={u.uid}>
                  <td>
                    <b>{u.fullName}</b>
                    <small>{u.email}</small>
                  </td>
                  <td>
                    <select
                      value={u.role}
                      disabled={u.uid === session.uid}
                      onChange={(e) =>
                        void updateStaffMemberRole(
                          u,
                          e.target.value as StaffRole,
                          u.active,
                          session.uid,
                        )
                      }
                      style={{
                        border: "1px solid var(--line)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 11,
                      }}
                    >
                      <option value="Administrator">Administrator</option>
                      <option value="Restaurant Manager">Restaurant Manager</option>
                      <option value="Cashier">Cashier</option>
                      <option value="Kitchen Staff">Kitchen Staff</option>
                    </select>
                  </td>
                  <td>
                    <Badge tone={u.active ? "success" : "neutral"}>
                      {u.active ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td>{formatTimestamp(u.updatedAt || u.createdAt)}</td>
                  <td>
                    {u.uid !== session.uid && (
                      <button
                        type="button"
                        className="filter-button"
                        onClick={() =>
                          void updateStaffMemberRole(u, u.role, !u.active, session.uid)
                        }
                      >
                        {u.active ? "Deactivate" : "Activate"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <PanelHead
          title="Provisioned staff invitations"
          link={`${invites.length} pending/claimed`}
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Invited email</th>
                <th>Name</th>
                <th>Assigned role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {invites.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: 20, color: "var(--muted)" }}>
                    No staff invites created yet. Use "Provision staff invite" to pre-authorize a
                    team member's verified Google/email account.
                  </td>
                </tr>
              ) : (
                invites.map((inv) => (
                  <tr key={inv.email}>
                    <td>
                      <b>{inv.email}</b>
                    </td>
                    <td>{inv.fullName}</td>
                    <td>{inv.role}</td>
                    <td>
                      <Badge tone={inv.active ? "success" : "neutral"}>
                        {inv.active ? "Active invite" : "Disabled"}
                      </Badge>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="filter-button"
                        onClick={() => void deleteStaffInvite(inv.email)}
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modal && (
        <div className="modal-backdrop" onMouseDown={() => setModal(false)}>
          <div className="dialog" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(false)}>
              <Icon name="close" />
            </button>
            <h2>Provision staff access</h2>
            <p>
              Pre-authorize a verified email address. When this user signs in via Google or Email,
              Firestore rules validate this invite before granting their operational role.
            </p>
            {error && <div className="auth-error-box">{error}</div>}
            <form onSubmit={(e) => void handleInvite(e)}>
              <label>
                Full name
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Priya Kulkarni"
                />
              </label>
              <label>
                Verified Google / work email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@urbantadka.example"
                />
              </label>
              <label>
                Role
                <select value={role} onChange={(e) => setRole(e.target.value as StaffRole)}>
                  <option value="Restaurant Manager">Restaurant Manager</option>
                  <option value="Cashier">Cashier</option>
                  <option value="Kitchen Staff">Kitchen Staff</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </label>
              <div className="modal-actions-row">
                <Button variant="outline" onClick={() => setModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={busy}>
                  {busy ? "Saving..." : "Provision invite"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {matrixRole && (
        <div className="modal-backdrop" onMouseDown={() => setMatrixRole(null)}>
          <div className="dialog" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setMatrixRole(null)}>
              <Icon name="close" />
            </button>
            <h2>{matrixRole} permissions</h2>
            <p>Enforced across both UI portals and Firestore security rules.</p>
            <ul style={{ paddingLeft: 18, fontSize: 13, lineHeight: 1.7 }}>
              {(rolePermissions[matrixRole] || []).map((perm) => (
                <li key={perm}>{perm}</li>
              ))}
            </ul>
            <div>
              <Button onClick={() => setMatrixRole(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Reports({
  activeTab,
  setActiveTab,
  orders,
  reservations,
  payments,
}: {
  activeTab: string;
  setActiveTab: (t: string) => void;
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  payments: PaymentRecord[];
}) {
  const [includeSample, setIncludeSample] = useState(true);
  const [dateRangeDays, setDateRangeDays] = useState<7 | 30 | 365>(30);

  const cutoffMs = Date.now() - dateRangeDays * 24 * 60 * 60 * 1000;
  const withinWindow = (ts: unknown, isSample?: boolean) => {
    const ms = toMillis(ts);
    if (!ms) return Boolean(isSample);
    return ms >= cutoffMs;
  };

  const scopedOrders = orders.filter(
    (o) => (includeSample || !o.isSample) && withinWindow(o.createdAt, o.isSample),
  );
  const scopedRes = reservations.filter(
    (r) => (includeSample || !r.isSample) && withinWindow(r.createdAt, r.isSample),
  );
  const scopedPay = payments.filter(
    (p) => (includeSample || !p.isSample) && withinWindow(p.createdAt, p.isSample),
  );

  const validOrders = scopedOrders.filter((o) => !["Rejected", "Cancelled"].includes(o.status));
  const grossSales = validOrders.reduce((s, o) => s + Number(o.total || 0), 0);
  const aov = validOrders.length ? Math.round(grossSales / validOrders.length) : 0;

  const prepDurations = scopedOrders
    .filter((o) => o.preparingAt && o.readyAt)
    .map((o) => Math.max(1, Math.round((Date.parse(o.readyAt!) - Date.parse(o.preparingAt!)) / 60000)));
  const avgPrep = prepDurations.length
    ? `${Math.round(prepDurations.reduce((a, b) => a + b, 0) / prepDurations.length)} min`
    : "—";

  const paySuccessPct = scopedPay.length
    ? `${Math.round(
        (scopedPay.filter((p) => p.status !== "Refunded (Test Mode)").length / scopedPay.length) *
          100,
      )}%`
    : "100%";

  const chartBuckets = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = i === 6 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" });
    const count =
      activeTab === "Reservations"
        ? scopedRes.filter((r) => r.date === key).length
        : validOrders
            .filter((o) => {
              const ms = toMillis(o.createdAt);
              if (!ms) return i === 6 && o.isSample;
              return new Date(ms).toISOString().slice(0, 10) === key;
            })
            .reduce((s, o) => s + (activeTab === "Daily Sales" ? o.total : 1), 0);
    return { label, value: count };
  });
  const maxChart = Math.max(10, ...chartBuckets.map((b) => b.value));

  const exportCsv = () => {
    let csv = "";
    if (activeTab === "Reservations") {
      csv = [
        "Ref,Guest,Phone,Date,Slot,PartySize,Table,Status,IsSample",
        ...scopedRes.map((r) =>
          [r.reservationRef, r.customerName, r.customerPhone, r.date, r.timeLabel, r.partySize, r.tableCode, r.status, r.isSample].join(","),
        ),
      ].join("\n");
    } else if (activeTab === "Payments") {
      csv = [
        "PaymentRef,OrderRef,Method,Amount,Status,TestMode,IsSample",
        ...scopedPay.map((p) =>
          [p.referenceCode, p.orderRef, p.method, p.amount, p.status, p.testMode, Boolean(p.isSample)].join(","),
        ),
      ].join("\n");
    } else {
      csv = [
        "OrderRef,Customer,Mode,Status,PaymentMethod,PaymentStatus,Total,IsSample",
        ...scopedOrders.map((o) =>
          [o.orderRef, `"${o.customerName}"`, o.mode, o.status, o.paymentMethod, o.paymentStatus, o.total, o.isSample].join(","),
        ),
      ].join("\n");
    }
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `dineease-${activeTab.toLowerCase().replace(/\s+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Business reports</h2>
          <p>
            Computed from Firestore transactions ({includeSample ? "Live + Sample" : "Live only"}).
          </p>
        </div>
        <div>
          <Button
            variant="outline"
            onClick={() => setIncludeSample((v) => !v)}
          >
            {includeSample ? "Sample: Included" : "Sample: Excluded"}
          </Button>
          <select
            value={dateRangeDays}
            onChange={(e) => setDateRangeDays(Number(e.target.value) as 7 | 30 | 365)}
            style={{
              height: 46,
              border: "1px solid var(--line)",
              borderRadius: 10,
              padding: "0 12px",
              background: "#fff",
              fontSize: 13,
            }}
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={365}>Last 12 months</option>
          </select>
          <Button onClick={exportCsv}>Export CSV</Button>
        </div>
      </div>

      <div className="report-tabs">
        {["Daily Sales", "Order Summary", "Reservations", "Payments", "Kitchen Performance"].map(
          (r) => (
            <button
              className={activeTab === r ? "active" : ""}
              onClick={() => setActiveTab(r)}
              key={r}
            >
              {r}
            </button>
          ),
        )}
      </div>

      <div className="kpi-grid report-kpis">
        <KpiCard
          label={activeTab === "Reservations" ? "Total reservations" : "Gross sales"}
          value={
            activeTab === "Reservations"
              ? String(scopedRes.length)
              : `₹${grossSales.toLocaleString("en-IN")}`
          }
          delta={`Last ${dateRangeDays} days`}
          icon="report"
        />
        <KpiCard
          label={activeTab === "Kitchen Performance" ? "Avg. prep time" : "Orders"}
          value={activeTab === "Kitchen Performance" ? avgPrep : String(scopedOrders.length)}
          delta={
            activeTab === "Kitchen Performance"
              ? `${prepDurations.length} timed orders`
              : `${validOrders.length} active/completed`
          }
          icon="order"
        />
        <KpiCard
          label={activeTab === "Payments" ? "Non-refunded rate" : "Avg. order value"}
          value={activeTab === "Payments" ? paySuccessPct : `₹${aov}`}
          delta={includeSample ? "Includes sample data" : "Live data only"}
          icon="check"
        />
      </div>

      <section className="panel report-detail">
        <PanelHead title={`${activeTab} trend`} link="7-day window" />
        <div className="bar-chart">
          <div className="y-labels">
            <span>{maxChart}</span>
            <span>{Math.round(maxChart * 0.5)}</span>
            <span>0</span>
          </div>
          <div className="bars">
            {chartBuckets.map((b, i) => (
              <div key={i}>
                <i style={{ height: `${Math.max(5, Math.round((b.value / maxChart) * 100))}%` }}>
                  <b>{b.value}</b>
                </i>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <PanelHead
          title={`${activeTab} records`}
          link={
            activeTab === "Reservations"
              ? `${scopedRes.length} rows`
              : activeTab === "Payments"
                ? `${scopedPay.length} rows`
                : `${scopedOrders.length} rows`
          }
        />
        {activeTab === "Reservations" ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Guest</th>
                  <th>Date &amp; time</th>
                  <th>Party / Table</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {scopedRes.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <b>#{r.reservationRef}</b> {r.isSample && <Badge tone="neutral">Sample</Badge>}
                    </td>
                    <td>{r.customerName}</td>
                    <td>
                      {r.date} {r.timeLabel}
                    </td>
                    <td>
                      {r.partySize} guests ({r.tableCode})
                    </td>
                    <td>
                      <Badge tone={reservationTone(r.status)}>{r.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === "Payments" ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Test reference</th>
                  <th>Order</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {scopedPay.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <b>{p.referenceCode}</b> {p.isSample && <Badge tone="neutral">Sample</Badge>}
                    </td>
                    <td>#{p.orderRef}</td>
                    <td>{p.method}</td>
                    <td>₹{p.amount}</td>
                    <td>
                      <Badge tone={p.status === "Simulated Paid" ? "success" : "warning"}>
                        {p.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <OrderTable rows={scopedOrders} select={() => {}} />
        )}
      </section>
    </main>
  );
}

function Configuration({
  session,
  settings,
  tables,
  onSeed,
  seeding,
}: {
  session: AuthSession;
  settings: RestaurantSettings;
  tables: RestaurantTable[];
  onSeed: () => void;
  seeding: boolean;
}) {
  const [tab, setTab] = useState("Restaurant profile");
  const [form, setForm] = useState<RestaurantSettings>(settings);
  const [busy, setBusy] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSaveSettings = async () => {
    setBusy(true);
    setSavedMsg("");
    setError("");
    try {
      await saveRestaurantSettings(form, {
        uid: session.uid,
        name: session.displayName,
        role: session.role,
      });
      setSavedMsg("Configuration saved to Firestore.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save configuration.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="ops-content">
      <div className="config-layout">
        <aside className="panel">
          {[
            "Restaurant profile",
            "Tables & capacity",
            "Ordering settings",
            "Reservation settings",
            "Payment settings",
          ].map((t) => (
            <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
              {t}
              <Icon name="chevron" size={15} />
            </button>
          ))}
        </aside>

        <section className="panel config-form">
          <p className="eyebrow">CONFIGURATION</p>
          <h2>{tab}</h2>
          <p>
            Changes persist directly to Firestore. Fields marked configurable reflect restaurant
            business decisions pending final confirmation.
          </p>

          {error && <div className="auth-error-box">{error}</div>}
          {savedMsg && <div className="info-note">{savedMsg}</div>}

          {tab === "Restaurant profile" && (
            <div className="field-grid">
              <label>
                Restaurant name
                <input
                  value={form.restaurantName}
                  onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
                />
              </label>
              <label>
                Outlet type
                <input value={form.outletType || "Single restaurant outlet"} readOnly />
              </label>
              <label>
                City
                <input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </label>
              <label>
                State
                <input
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                />
              </label>
              <label className="full">
                Contact address
                <textarea
                  value={form.address || ""}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </label>
              <label>
                Cuisines
                <input
                  value={form.cuisines || "Indian, Chinese, Continental"}
                  onChange={(e) => setForm({ ...form, cuisines: e.target.value })}
                />
              </label>
              <label>
                Opening hours
                <input
                  value={form.openingHours || ""}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      openingHours: e.target.value,
                      openingHoursConfigured: e.target.value.trim().length > 0,
                    })
                  }
                  placeholder="e.g. 12:00 PM – 11:00 PM"
                />
              </label>
            </div>
          )}

          {tab === "Tables & capacity" && (
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr>
                    <th>Table</th>
                    <th>Zone</th>
                    <th>Seats (Configurable)</th>
                    <th>Active</th>
                  </tr>
                </thead>
                <tbody>
                  {tables.map((t) => (
                    <tr key={t.id}>
                      <td>
                        <b>{t.tableCode}</b>
                        <small>{t.capacityConfigured ? "Confirmed" : "Default sample"}</small>
                      </td>
                      <td>{t.zone}</td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          defaultValue={t.capacity}
                          onBlur={(e) =>
                            void saveRestaurantTable({
                              ...t,
                              capacity: Math.max(1, Number(e.target.value) || t.capacity),
                              capacityConfigured: true,
                              label: `Table ${t.tableCode}`,
                            })
                          }
                          style={{
                            width: 68,
                            height: 32,
                            border: "1px solid var(--line)",
                            borderRadius: 6,
                            padding: "0 8px",
                          }}
                        />
                      </td>
                      <td>
                        <label className="switch">
                          <input
                            type="checkbox"
                            checked={t.active}
                            onChange={() =>
                              void saveRestaurantTable({ ...t, active: !t.active })
                            }
                          />
                          <i></i>
                        </label>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "Ordering settings" && (
            <div className="setting-list">
              <div className="setting-row">
                <div>
                  <b>Takeaway orders</b>
                  <p>Accept customer pickup orders</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.takeawayEnabled}
                    onChange={(e) => setForm({ ...form, takeawayEnabled: e.target.checked })}
                  />
                  <i></i>
                </label>
              </div>
              <div className="setting-row">
                <div>
                  <b>Dine-in ordering method</b>
                  <p>Configurable: pre-order, table QR, or pending decision</p>
                </div>
                <select
                  value={form.dineInMethod}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      dineInMethod: e.target.value as RestaurantSettings["dineInMethod"],
                    })
                  }
                  style={{ height: 36, border: "1px solid var(--line)", borderRadius: 7, padding: "0 8px" }}
                >
                  <option value="pending_configuration">Pending final configuration</option>
                  <option value="pre_order">Pre-order before arrival</option>
                  <option value="table_qr">Table QR ordering</option>
                </select>
              </div>
              <div className="setting-row disabled">
                <div>
                  <b>Home delivery (Out of scope)</b>
                  <p>Excluded from the initial DineEase release</p>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={false} disabled />
                  <i></i>
                </label>
              </div>
              <div className="setting-row">
                <div>
                  <b>Manual staff order confirmation</b>
                  <p>Orders remain in Placed until confirmed by staff before Kitchen receives them</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.manualOrderConfirmationRequired}
                    onChange={(e) =>
                      setForm({ ...form, manualOrderConfirmationRequired: e.target.checked })
                    }
                  />
                  <i></i>
                </label>
              </div>
              <div className="setting-row">
                <div>
                  <b>Applicable charges (%)</b>
                  <p>Leave 0 / unconfigured to apply zero extra charges</p>
                </div>
                <input
                  type="number"
                  min={0}
                  max={30}
                  step={0.5}
                  value={form.applicableChargesRate || 0}
                  onChange={(e) => {
                    const rate = Math.max(0, Math.min(30, Number(e.target.value) || 0));
                    setForm({
                      ...form,
                      applicableChargesRate: rate,
                      applicableChargesConfigured: rate > 0,
                    });
                  }}
                  style={{ width: 84, height: 34, border: "1px solid var(--line)", borderRadius: 6, padding: "0 8px" }}
                />
              </div>
            </div>
          )}

          {tab === "Reservation settings" && (
            <div className="field-grid">
              <label>
                Reservation duration
                <input value="90 minutes (standard)" readOnly />
              </label>
              <label>
                Grace period
                <input value="15 minutes" readOnly />
              </label>
              <label>
                Modification / cancellation cutoff
                <input value="Up to 2 hours before slot" readOnly />
              </label>
              <label>
                Advance payment
                <input value="Not required (Free reservation)" readOnly />
              </label>
            </div>
          )}

          {tab === "Payment settings" && (
            <div className="setting-list">
              <div className="setting-row">
                <div>
                  <b>Payment Simulation Mode (TEST_MODE)</b>
                  <p>Simulates UPI, Card, and Cash-at-Restaurant flows without real gateway charges</p>
                </div>
                <Badge tone="warning">TEST_MODE Active</Badge>
              </div>
              <div className="setting-row">
                <div>
                  <b>UPI (Simulated)</b>
                  <p>Show UPI payment option at checkout</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.upiEnabled ?? true}
                    onChange={(e) => setForm({ ...form, upiEnabled: e.target.checked })}
                  />
                  <i></i>
                </label>
              </div>
              <div className="setting-row">
                <div>
                  <b>Debit / Credit Card (Simulated)</b>
                  <p>No real card numbers or CVVs collected</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.cardEnabled ?? true}
                    onChange={(e) => setForm({ ...form, cardEnabled: e.target.checked })}
                  />
                  <i></i>
                </label>
              </div>
              <div className="setting-row">
                <div>
                  <b>Cash at Restaurant</b>
                  <p>Pay upon collection at counter</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.cashEnabled ?? true}
                    onChange={(e) => setForm({ ...form, cashEnabled: e.target.checked })}
                  />
                  <i></i>
                </label>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
            {tab !== "Tables & capacity" && (
              <Button disabled={busy} onClick={() => void handleSaveSettings()}>
                {busy ? "Saving..." : "Save configuration"}
              </Button>
            )}
            <Button variant="outline" disabled={seeding} onClick={onSeed}>
              {seeding ? "Seeding..." : "Seed sample dataset"}
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Activity({ logs }: { logs: ActivityLogRecord[] }) {
  const [filter, setFilter] = useState("all");

  const filtered = logs.filter((l) => filter === "all" || l.entityType === filter);

  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>System activity</h2>
          <p>Append-only operational audit log persisted in Firestore.</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-button"
          style={{ padding: "0 12px" }}
        >
          <option value="all">All activity</option>
          <option value="order">Orders</option>
          <option value="reservation">Reservations</option>
          <option value="staff">Staff &amp; roles</option>
          <option value="staffInvite">Staff invites</option>
          <option value="settings">Configuration</option>
        </select>
      </div>
      <section className="panel activity-list">
        {filtered.length === 0 ? (
          <p style={{ padding: 24, fontSize: 12, color: "var(--muted)", margin: 0 }}>
            No activity logs recorded yet.
          </p>
        ) : (
          filtered.slice(0, 50).map((log) => (
            <article key={log.id}>
              <span>
                <Icon
                  name={
                    log.entityType === "reservation"
                      ? "calendar"
                      : log.entityType === "staff" || log.entityType === "staffInvite"
                        ? "users"
                        : log.entityType === "settings"
                          ? "settings"
                          : "order"
                  }
                />
              </span>
              <div>
                <b>{log.action}</b>
                <p>
                  {log.actorName} ({log.actorRole})
                  {log.details ? ` · ${log.details}` : ""}
                </p>
              </div>
              <time>{formatTimestamp(log.createdAt)}</time>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
