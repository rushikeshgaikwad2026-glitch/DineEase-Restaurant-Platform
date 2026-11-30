import React, { useState } from "react";
import type { AuthSession, NotificationRecord, Portal } from "../types";
import { signInWithEmailPassword, signInWithGooglePopup, signOutUser } from "../services/firestoreService";

export const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const paths: Record<string, React.ReactNode> = {
    leaf: (
      <>
        <path d="M20 4c-7 0-12 3-12 9 0 2 1 4 3 5" />
        <path d="M4 20c2-5 6-9 12-12" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    cart: (
      <>
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
        <path d="M3 4h2l2.4 11.5a2 2 0 0 0 2 1.5h8.7a2 2 0 0 0 2-1.6L22 8H6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    order: (
      <>
        <path d="M6 3h12v18H6z" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    report: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    logout: <path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name]}
    </svg>
  );
};

export const Badge = ({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: string;
}) => <span className={`badge badge-${tone}`}>{children}</span>;

export const Button = ({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  variant?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`btn btn-${variant} ${className}`}
  >
    {children}
  </button>
);

export const Logo = ({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) => (
  <div className={`logo ${light ? "logo-light" : ""}`}>
    <span className="logo-mark">
      <Icon name="leaf" size={22} />
    </span>
    {!compact && (
      <span>
        DINE<span>EASE</span>
      </span>
    )}
  </div>
);

export const PortalSwitcher = ({
  portal,
  setPortal,
}: {
  portal: Portal;
  setPortal: (p: Portal) => void;
}) => (
  <div className="portal-switcher" aria-label="Switch portal">
    {(["customer", "staff", "kitchen", "admin"] as Portal[]).map((p) => (
      <button key={p} className={portal === p ? "active" : ""} onClick={() => setPortal(p)}>
        {p}
      </button>
    ))}
  </div>
);

export function EmptyState({
  title,
  text,
  cta = "Browse menu",
  onClick,
}: {
  title: string;
  text: string;
  cta?: string;
  onClick?: () => void;
}) {
  return (
    <div className="empty-state">
      <span>
        <Icon name="search" size={30} />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      {onClick && <Button onClick={onClick}>{cta}</Button>}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  icon,
  tone = "green",
}: {
  label: string;
  value: string;
  delta: string;
  icon: string;
  tone?: string;
}) {
  return (
    <article className="kpi-card">
      <div className={`kpi-icon ${tone}`}>
        <Icon name={icon} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{delta}</small>
      </div>
    </article>
  );
}

export const PanelHead = ({
  title,
  link,
  onClick,
}: {
  title: string;
  link: string;
  onClick?: () => void;
}) => (
  <header className="panel-head">
    <h3>{title}</h3>
    <button type="button" onClick={onClick}>
      {link}
      {onClick && <Icon name="chevron" size={14} />}
    </button>
  </header>
);

export const navConfig = {
  staff: [
    { id: "dashboard", label: "Overview", icon: "grid" },
    { id: "orders", label: "Orders", icon: "order" },
    { id: "reservations", label: "Reservations", icon: "calendar" },
    { id: "menu", label: "Menu management", icon: "leaf" },
    { id: "customers", label: "Customers", icon: "users" },
    { id: "settings", label: "Profile & settings", icon: "settings" },
  ],
  kitchen: [
    { id: "board", label: "Order board", icon: "grid" },
    { id: "history", label: "Kitchen history", icon: "order" },
  ],
  admin: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "users", label: "Users & roles", icon: "users" },
    { id: "reports", label: "Business reports", icon: "report" },
    { id: "configuration", label: "Configuration", icon: "settings" },
    { id: "activity", label: "System activity", icon: "clock" },
  ],
};

export function AppShell({
  portal,
  page,
  setPage,
  children,
  switchPortal,
  session,
  pendingOrdersCount = 0,
  notifications = [],
  onMarkNotificationRead,
}: {
  portal: "staff" | "kitchen" | "admin";
  page: string;
  setPage: (p: string) => void;
  children: React.ReactNode;
  switchPortal: (p: Portal) => void;
  session: AuthSession;
  pendingOrdersCount?: number;
  notifications?: NotificationRecord[];
  onMarkNotificationRead?: (id: string) => void;
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const labels = {
    staff: "Staff operations",
    kitchen: "Kitchen display",
    admin: "Administration",
  };
  const nav = navConfig[portal];
  const unreadCount = notifications.filter((n) => !n.read).length;
  const initials = session.displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("") || "DE";
  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className={`ops-app ${portal}-theme`}>
      <aside className="sidebar">
        <Logo light />
        <div className="workspace-label">
          <span>{portal === "kitchen" ? "KT" : "UT"}</span>
          <div>
            <b>The Urban Tadka</b>
            <small>{labels[portal]}</small>
          </div>
        </div>
        <nav>
          {nav.map((n) => (
            <button
              key={n.id}
              className={page === n.id ? "active" : ""}
              onClick={() => setPage(n.id)}
            >
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.id === "orders" && portal === "staff" && pendingOrdersCount > 0 && (
                <i>{pendingOrdersCount}</i>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => switchPortal("customer")}>
            <Icon name="logout" /> Exit to customer site
          </button>
          <button
            onClick={() => {
              void signOutUser();
            }}
          >
            <Icon name="user" /> Sign out ({session.role})
          </button>
          <div>
            <span>{initials}</span>
            <p>
              <b>{session.displayName}</b>
              <small>{session.role}</small>
            </p>
            <Icon name="chevron" />
          </div>
        </div>
      </aside>
      <div className="ops-main">
        <header className="ops-header">
          <div>
            <h1>{nav.find((n) => n.id === page)?.label}</h1>
            <span>{todayLabel}</span>
          </div>
          <div style={{ position: "relative" }}>
            <span className="prototype-tag">Live Firestore · Test Payment Mode</span>
            <button
              className="icon-btn"
              aria-label="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
            >
              <Icon name="bell" />
              {unreadCount > 0 && <i></i>}
            </button>
            <div className="avatar small">{initials}</div>
            {notifOpen && (
              <div className="notif-popover">
                <div className="notif-head">
                  <b>Notifications ({unreadCount} unread)</b>
                  <button onClick={() => setNotifOpen(false)}>Close</button>
                </div>
                {notifications.length === 0 ? (
                  <p className="notif-empty">No notifications yet.</p>
                ) : (
                  <div className="notif-list">
                    {notifications.slice(0, 8).map((n) => (
                      <button
                        key={n.id}
                        className={`notif-item ${n.read ? "" : "unread"}`}
                        onClick={() => onMarkNotificationRead?.(n.id)}
                      >
                        <b>{n.title}</b>
                        <span>{n.message}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

export function RoleLogin({
  title,
  description,
  requiredRoles,
  session,
  authLoading,
  onBack,
}: {
  title: string;
  description: string;
  requiredRoles: string[];
  session: AuthSession | null;
  authLoading: boolean;
  onBack: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleGoogle = async () => {
    setError("");
    setBusy(true);
    try {
      await signInWithGooglePopup();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google Sign-In failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signInWithEmailPassword(email, password);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Sign-in failed.";
      if (msg.includes("auth/operation-not-allowed")) {
        setError(
          "Email/Password sign-in is not yet enabled in Firebase Console. Use Google Sign-In or enable Email/Password under Authentication → Sign-in method.",
        );
      } else {
        setError(msg);
      }
    } finally {
      setBusy(false);
    }
  };

  const unauthorizedSignedIn = session && !requiredRoles.includes(session.role);

  return (
    <main className="login-page">
      <section className="login-brand">
        <Logo light />
        <div>
          <p className="eyebrow">THE URBAN TADKA · PUNE</p>
          <h1>
            Restaurant service,
            <br />
            beautifully coordinated.
          </h1>
          <p>
            One connected workspace for guest orders, table reservations, kitchen preparation and
            business insight.
          </p>
        </div>
        <small>DineEase · Role-based operational security</small>
      </section>
      <section className="login-form-wrap">
        <button className="back-link" onClick={onBack}>
          ← Back to customer site
        </button>
        <div className="login-card">
          <span className="login-icon">
            <Icon name="user" size={25} />
          </span>
          <h2>{title}</h2>
          <p>{description}</p>
          <Badge tone="success">Authorized roles: {requiredRoles.join(", ")}</Badge>

          {unauthorizedSignedIn && (
            <div className="auth-error-box">
              <b>Access denied for {session.email}</b>
              <p>
                Your account currently holds the <strong>{session.role}</strong> role. Customers
                cannot self-assign operational roles. Ask an Administrator to provision an invite
                in Admin → Users &amp; Roles.
              </p>
              <Button variant="outline" onClick={() => void signOutUser()}>
                Sign out &amp; switch account
              </Button>
            </div>
          )}

          {error && <div className="auth-error-box">{error}</div>}

          <Button
            className="full-btn"
            disabled={busy || authLoading}
            onClick={() => void handleGoogle()}
          >
            {busy || authLoading ? "Verifying account..." : "Continue with Google Sign-In"}
            <Icon name="arrow" />
          </Button>

          <div className="auth-divider">
            <span>or sign in with provisioned staff email</span>
          </div>

          <form onSubmit={(e) => void handleEmailLogin(e)}>
            <label>
              Work email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@urbantadka.example"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </label>
            <Button type="submit" variant="outline" className="full-btn" disabled={busy || authLoading}>
              Sign in with Email &amp; Password
            </Button>
          </form>

          <div className="prototype-login-note">
            <b>Secure role provisioning</b>
            <span>
              Operational accounts require Administrator provisioning. Public sign-up only creates
              Customer accounts.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

export function formatDishImageStyle(imageUrl?: string, imagePosition?: string): React.CSSProperties {
  const safeUrl =
    imageUrl &&
    (imageUrl.startsWith("/assets/") ||
      imageUrl.startsWith("https://") ||
      imageUrl.startsWith("data:image/"))
      ? imageUrl
      : "/assets/dineease-hero.png";
  return {
    backgroundImage: `url("${safeUrl}")`,
    backgroundPosition: imagePosition || "center center",
    backgroundSize: "cover",
  };
}

export async function compressFoodImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const maxWidth = 640;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported."));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
        if (dataUrl.length > 115000) {
          resolve(canvas.toDataURL("image/jpeg", 0.55));
        } else {
          resolve(dataUrl);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
