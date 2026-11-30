import { useState } from "react";

type Portal = "customer" | "staff" | "kitchen" | "admin";
type CustomerPage =
  | "home"
  | "menu"
  | "reservations"
  | "orders"
  | "cart"
  | "checkout"
  | "confirmation"
  | "tracking";
type StaffPage = "dashboard" | "orders" | "reservations" | "menu" | "customers" | "settings";
type KitchenPage = "board" | "history";
type AdminPage = "overview" | "users" | "reports" | "configuration" | "activity";

const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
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
    report: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5" />
      </>
    ),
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

const Badge = ({ children, tone = "neutral" }: { children: React.ReactNode; tone?: string }) => (
  <span className={`badge badge-${tone}`}>{children}</span>
);
const Button = ({
  children,
  variant = "primary",
  onClick,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) => (
  <button type={type} onClick={onClick} className={`btn btn-${variant} ${className}`}>
    {children}
  </button>
);

const Logo = ({ light = false, compact = false }: { light?: boolean; compact?: boolean }) => (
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

const dishes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Indian",
    price: 250,
    desc: "Cottage cheese simmered in a silky tomato and cashew gravy.",
    veg: true,
    pos: "66% 54%",
    popular: true,
  },
  {
    id: 2,
    name: "Veg Fried Rice",
    category: "Chinese",
    price: 180,
    desc: "Wok-tossed rice with seasonal vegetables and aromatics.",
    veg: true,
    pos: "83% 20%",
  },
  {
    id: 3,
    name: "Hakka Noodles",
    category: "Chinese",
    price: 200,
    desc: "Classic street-style noodles tossed over a high flame.",
    veg: true,
    pos: "88% 80%",
  },
  {
    id: 4,
    name: "White Sauce Pasta",
    category: "Continental",
    price: 280,
    desc: "Penne in a creamy herb sauce with roasted vegetables.",
    veg: true,
    pos: "74% 75%",
  },
  {
    id: 5,
    name: "Butter Naan",
    category: "Breads",
    price: 40,
    desc: "Soft tandoor-baked bread finished with cultured butter.",
    veg: true,
    pos: "88% 5%",
  },
  {
    id: 6,
    name: "Masala Papad",
    category: "Starters",
    price: 60,
    desc: "Crisp papad topped with onion, tomato and fresh coriander.",
    veg: true,
    pos: "90% 45%",
    unavailable: true,
  },
];

const orders = [
  {
    ref: "#DE-1048",
    customer: "Aarav Mehta",
    items: "3 items",
    mode: "Takeaway",
    time: "12:42 PM",
    payment: "UPI",
    status: "New",
    tone: "warning",
  },
  {
    ref: "#DE-1047",
    customer: "Nisha Rao",
    items: "2 items",
    mode: "Takeaway",
    time: "12:34 PM",
    payment: "Card",
    status: "Preparing",
    tone: "info",
  },
  {
    ref: "#DE-1046",
    customer: "Rohan Shah",
    items: "4 items",
    mode: "Dine-in*",
    time: "12:19 PM",
    payment: "Cash",
    status: "Ready",
    tone: "success",
  },
  {
    ref: "#DE-1045",
    customer: "Meera Joshi",
    items: "1 item",
    mode: "Takeaway",
    time: "11:58 AM",
    payment: "UPI",
    status: "Completed",
    tone: "neutral",
  },
];

const PortalSwitcher = ({
  portal,
  setPortal,
}: {
  portal: Portal;
  setPortal: (p: Portal) => void;
}) => (
  <div className="portal-switcher" aria-label="Switch prototype portal">
    {(["customer", "staff", "kitchen", "admin"] as Portal[]).map((p) => (
      <button key={p} className={portal === p ? "active" : ""} onClick={() => setPortal(p)}>
        {p}
      </button>
    ))}
  </div>
);

function CustomerPortal({ switchPortal }: { switchPortal: (p: Portal) => void }) {
  const [page, setPage] = useState<CustomerPage>("home");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof dishes)[number] | null>(null);
  const [cart, setCart] = useState([
    { ...dishes[0], qty: 1 },
    { ...dishes[4], qty: 2 },
  ]);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const filtered = dishes.filter(
    (d) =>
      (category === "All" || d.category === category) &&
      d.name.toLowerCase().includes(search.toLowerCase()),
  );
  const go = (p: CustomerPage) => {
    setPage(p);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const add = (dish: (typeof dishes)[number]) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === dish.id);
      return exists
        ? prev.map((i) => (i.id === dish.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...dish, qty: 1 }];
    });
    setSelected(null);
    setToast(`${dish.name} added to your cart`);
    setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="customer-app">
      <header className="customer-header">
        <button className="logo-button" onClick={() => go("home")}>
          <Logo />
        </button>
        <nav className={mobileNav ? "open" : ""}>
          {(
            [
              ["home", "Home"],
              ["menu", "Menu"],
              ["reservations", "Reservations"],
              ["orders", "My Orders"],
            ] as [CustomerPage, string][]
          ).map(([id, label]) => (
            <button key={id} className={page === id ? "active" : ""} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn account-btn" onClick={() => go("orders")}>
            <Icon name="user" />
            <span>Account</span>
          </button>
          <button className="cart-btn" onClick={() => go("cart")}>
            <Icon name="cart" />
            <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </button>
          <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)}>
            <Icon name={mobileNav ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {page === "home" && <CustomerHome go={go} />}
      {page === "menu" && (
        <main className="page-shell">
          <div className="page-title-row">
            <div>
              <p className="eyebrow">OUR MENU</p>
              <h1>Made for every craving.</h1>
              <p>
                Indian comfort, Chinese classics and Continental favourites—made fresh to order.
              </p>
            </div>
            <div className="search">
              <Icon name="search" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes"
              />
            </div>
          </div>
          <div className="category-tabs">
            {[
              "All",
              "Indian",
              "Chinese",
              "Continental",
              "Starters",
              "Main Course",
              "Breads",
              "Desserts",
              "Beverages",
            ].map((c) => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {filtered.map((d) => (
              <FoodCard key={d.id} dish={d} onDetails={() => setSelected(d)} onAdd={() => add(d)} />
            ))}
          </div>
          {!filtered.length && (
            <EmptyState
              title="No dishes found"
              text="Try another search or browse all menu categories."
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            />
          )}
        </main>
      )}
      {page === "cart" && <Cart cart={cart} total={cartTotal} setCart={setCart} go={go} />}
      {page === "checkout" && <Checkout cart={cart} total={cartTotal} go={go} />}
      {page === "confirmation" && <Confirmation go={go} />}
      {page === "tracking" && <Tracking go={go} />}
      {page === "reservations" && <Reservation />}
      {page === "orders" && <MyAccount go={go} />}

      {selected && (
        <ItemModal dish={selected} close={() => setSelected(null)} add={() => add(selected)} />
      )}
      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" />
          </span>
          {toast}
        </div>
      )}
      <CustomerFooter switchPortal={switchPortal} />
    </div>
  );
}

function CustomerHome({ go }: { go: (p: CustomerPage) => void }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="restaurant-tag">
            <span></span> THE URBAN TADKA · PUNE
          </div>
          <h1>
            Delicious food.
            <br />
            <em>Effortless ordering.</em>
          </h1>
          <p>
            Comforting Indian favourites, vibrant Asian flavours and modern Continental plates—all
            thoughtfully prepared for you.
          </p>
          <div className="hero-actions">
            <Button onClick={() => go("menu")}>
              Explore menu <Icon name="arrow" />
            </Button>
            <Button variant="light" onClick={() => go("reservations")}>
              Reserve a table
            </Button>
          </div>
          <div className="hero-trust">
            <span>
              <Icon name="check" /> Made fresh
            </span>
            <span>
              <Icon name="clock" /> Easy pickup
            </span>
            <span>
              <Icon name="calendar" /> Free reservations
            </span>
          </div>
        </div>
        <div className="hero-image">
          <img src="/assets/dineease-hero.png" alt="A premium spread of Indian dishes" />
          <div className="hero-card">
            <span className="dish-icon">V</span>
            <div>
              <strong>Guest favourite</strong>
              <p>Paneer Butter Masala</p>
            </div>
            <b>₹250</b>
          </div>
        </div>
      </section>
      <section className="section featured">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HOUSE FAVOURITES</p>
            <h2>What Pune is craving</h2>
          </div>
          <button className="text-link" onClick={() => go("menu")}>
            View full menu <Icon name="arrow" />
          </button>
        </div>
        <div className="featured-grid">
          {dishes.slice(0, 3).map((d, i) => (
            <article className="featured-card" key={d.id}>
              <div className="food-image" style={{ backgroundPosition: d.pos }}>
                {i === 0 && <Badge tone="accent">Bestseller</Badge>}
              </div>
              <div>
                <span className="veg-dot"></span>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
                <footer>
                  <b>₹{d.price}</b>
                  <button onClick={() => go("menu")}>
                    View dish <Icon name="chevron" size={15} />
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="category-showcase">
        <div>
          <p className="eyebrow">EXPLORE BY CUISINE</p>
          <h2>Something for everyone.</h2>
        </div>
        <div className="cuisine-list">
          {["Indian classics", "Indo-Chinese", "Continental", "Sweet endings"].map((c, i) => (
            <button key={c} onClick={() => go("menu")}>
              <span>0{i + 1}</span>
              <strong>{c}</strong>
              <Icon name="arrow" />
            </button>
          ))}
        </div>
      </section>
      <section className="highlights">
        <article>
          <span>01</span>
          <h3>Thoughtfully prepared</h3>
          <p>Fresh ingredients, trusted recipes and attention to every detail.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Your time, respected</h3>
          <p>Clear order updates and a simple reservation experience.</p>
        </article>
        <article>
          <span>03</span>
          <h3>One table, waiting</h3>
          <p>Reserve in a few steps, with no advance payment required.</p>
        </article>
        <aside>
          <p className="eyebrow">PLAN YOUR VISIT</p>
          <h3>The Urban Tadka</h3>
          <p>Koregaon Park, Pune, Maharashtra</p>
          <div>
            <Icon name="clock" />
            <span>
              <b>Opening hours</b>
              <small>Configured by restaurant</small>
            </span>
          </div>
          <Button variant="light" onClick={() => go("reservations")}>
            Reserve now
          </Button>
        </aside>
      </section>
    </main>
  );
}

function FoodCard({
  dish,
  onDetails,
  onAdd,
}: {
  dish: (typeof dishes)[number];
  onDetails: () => void;
  onAdd: () => void;
}) {
  return (
    <article className={`food-card ${dish.unavailable ? "unavailable" : ""}`}>
      <button
        className="food-card-image"
        style={{ backgroundPosition: dish.pos }}
        onClick={onDetails}
      >
        <span className="veg-dot"></span>
        {dish.popular && <Badge tone="accent">Popular</Badge>}
        {dish.unavailable && <div className="sold-out">Currently unavailable</div>}
      </button>
      <div className="food-card-body">
        <div>
          <p className="food-category">{dish.category}</p>
          <h3>{dish.name}</h3>
          <p>{dish.desc}</p>
        </div>
        <footer>
          <b>₹{dish.price}</b>
          <button disabled={dish.unavailable} onClick={onAdd}>
            {dish.unavailable ? (
              "Unavailable"
            ) : (
              <>
                <Icon name="plus" size={17} /> Add
              </>
            )}
          </button>
        </footer>
      </div>
    </article>
  );
}

function ItemModal({
  dish,
  close,
  add,
}: {
  dish: (typeof dishes)[number];
  close: () => void;
  add: () => void;
}) {
  const [qty, setQty] = useState(1);
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="item-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close}>
          <Icon name="close" />
        </button>
        <div className="item-modal-image" style={{ backgroundPosition: dish.pos }}></div>
        <div className="item-modal-content">
          <Badge tone="success">Vegetarian</Badge>
          <h2>{dish.name}</h2>
          <p>{dish.desc} Prepared fresh with balanced spices and a rich, comforting finish.</p>
          <div className="option-block">
            <div>
              <strong>Choose spice level</strong>
              <span>Required</span>
            </div>
            {["Mild", "Medium", "Spicy"].map((x, i) => (
              <label key={x}>
                <input type="radio" name="spice" defaultChecked={i === 1} />
                <span>{x}</span>
              </label>
            ))}
          </div>
          <label className="instruction">
            <strong>Special instructions</strong>
            <textarea placeholder="Add a note for the kitchen (optional)" />
          </label>
          <div className="modal-action">
            <div className="quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Icon name="minus" size={16} />
              </button>
              <b>{qty}</b>
              <button onClick={() => setQty(qty + 1)}>
                <Icon name="plus" size={16} />
              </button>
            </div>
            <Button onClick={add}>Add to cart · ₹{dish.price * qty}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart({
  cart,
  total,
  setCart,
  go,
}: {
  cart: any[];
  total: number;
  setCart: React.Dispatch<React.SetStateAction<any[]>>;
  go: (p: CustomerPage) => void;
}) {
  const update = (id: number, amount: number) =>
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i)),
    );
  return (
    <main className="page-shell narrow">
      <div className="breadcrumbs">
        Menu <span>/</span> Your cart
      </div>
      <div className="page-heading">
        <p className="eyebrow">YOUR ORDER</p>
        <h1>Review your cart</h1>
      </div>
      {cart.length ? (
        <div className="checkout-layout">
          <section className="cart-panel">
            <div className="panel-title">
              <h2>{cart.reduce((s, i) => s + i.qty, 0)} items</h2>
              <button onClick={() => go("menu")}>+ Add more items</button>
            </div>
            {cart.map((i) => (
              <div className="cart-item" key={i.id}>
                <div className="cart-thumb" style={{ backgroundPosition: i.pos }}></div>
                <div className="cart-item-info">
                  <span className="veg-dot"></span>
                  <h3>{i.name}</h3>
                  <p>
                    Medium spice · <button>Edit customization</button>
                  </p>
                  <button
                    className="remove"
                    onClick={() => setCart((prev) => prev.filter((x) => x.id !== i.id))}
                  >
                    Remove
                  </button>
                </div>
                <div className="cart-end">
                  <b>₹{i.price * i.qty}</b>
                  <div className="quantity small">
                    <button onClick={() => update(i.id, -1)}>
                      <Icon name="minus" size={14} />
                    </button>
                    <span>{i.qty}</span>
                    <button onClick={() => update(i.id, 1)}>
                      <Icon name="plus" size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <label className="order-note">
              <Icon name="order" />
              <input placeholder="Add instructions for the whole order" />
            </label>
          </section>
          <OrderSummary total={total} action={() => go("checkout")} />
        </div>
      ) : (
        <EmptyState
          title="Your cart is empty"
          text="Explore the menu and add something delicious."
          onClick={() => go("menu")}
        />
      )}
    </main>
  );
}

function OrderSummary({ total, action }: { total: number; action: () => void }) {
  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <div>
        <span>Subtotal</span>
        <b>₹{total}</b>
      </div>
      <div>
        <span>Applicable charges</span>
        <small>Calculated at checkout, if applicable</small>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <b>₹{total}</b>
      </div>
      <Button onClick={action}>
        Proceed to checkout <Icon name="arrow" />
      </Button>
      <p>
        <Icon name="check" size={14} /> No hidden charge percentages added
      </p>
    </aside>
  );
}

function Checkout({
  cart,
  total,
  go,
}: {
  cart: any[];
  total: number;
  go: (p: CustomerPage) => void;
}) {
  const [mode, setMode] = useState("takeaway");
  const [payment, setPayment] = useState("UPI");
  return (
    <main className="page-shell narrow">
      <div className="breadcrumbs">
        Cart <span>/</span> Checkout
      </div>
      <div className="page-heading">
        <p className="eyebrow">GUEST CHECKOUT</p>
        <h1>Almost there.</h1>
        <p>No account needed. We’ll use these details only for your order.</p>
      </div>
      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            go("confirmation");
          }}
        >
          <section className="form-section">
            <div className="number">1</div>
            <div>
              <h2>Contact details</h2>
              <p>We’ll send order updates to your mobile number.</p>
              <div className="field-grid">
                <label>
                  Full name
                  <input required placeholder="e.g. Ananya Sharma" />
                </label>
                <label>
                  Mobile number
                  <input required placeholder="+91 98765 43210" />
                </label>
                <label className="full">
                  Email address <small>Optional</small>
                  <input type="email" placeholder="ananya@example.com" />
                </label>
              </div>
            </div>
          </section>
          <section className="form-section">
            <div className="number">2</div>
            <div>
              <h2>Order mode</h2>
              <p>Choose how you’d like to receive your order.</p>
              <div className="choice-grid">
                <button
                  type="button"
                  className={mode === "takeaway" ? "selected" : ""}
                  onClick={() => setMode("takeaway")}
                >
                  <span>
                    <Icon name="order" />
                  </span>
                  <b>Takeaway</b>
                  <small>Pick up at the restaurant</small>
                  <i>
                    <Icon name="check" size={14} />
                  </i>
                </button>
                <button
                  type="button"
                  className={mode === "dinein" ? "selected" : ""}
                  onClick={() => setMode("dinein")}
                >
                  <span>
                    <Icon name="users" />
                  </span>
                  <b>Dine-in</b>
                  <small>Workflow pending configuration</small>
                  <i>
                    <Icon name="check" size={14} />
                  </i>
                </button>
              </div>
              <div className="info-note">
                Home delivery is not available in this release. Dine-in ordering is shown as a
                configurable workflow.
              </div>
            </div>
          </section>
          <section className="form-section">
            <div className="number">3</div>
            <div>
              <h2>Payment method</h2>
              <div className="payment-list">
                {["UPI", "Debit / Credit Card", "Cash at Restaurant"].map((x) => (
                  <label key={x} className={payment === x ? "selected" : ""}>
                    <input type="radio" checked={payment === x} onChange={() => setPayment(x)} />
                    <b>{x}</b>
                    <span>
                      {x === "UPI"
                        ? "Pay using any UPI app"
                        : x === "Debit / Credit Card"
                          ? "Secure card payment"
                          : "Pay when you collect"}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </section>
          <Button type="submit" className="place-order">
            Place order · ₹{total}
          </Button>
        </form>
        <aside className="order-summary checkout-summary">
          <h2>
            Your order <span>{cart.reduce((s, i) => s + i.qty, 0)} items</span>
          </h2>
          {cart.map((i) => (
            <div className="mini-item" key={i.id}>
              <span>{i.qty}×</span>
              <p>{i.name}</p>
              <b>₹{i.price * i.qty}</b>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <b>₹{total}</b>
          </div>
          <button onClick={() => go("cart")}>Edit cart</button>
        </aside>
      </div>
    </main>
  );
}

function Confirmation({ go }: { go: (p: CustomerPage) => void }) {
  return (
    <main className="success-page">
      <div className="success-icon">
        <Icon name="check" size={34} />
      </div>
      <p className="eyebrow">ORDER RECEIVED</p>
      <h1>Thank you, Ananya.</h1>
      <p>Your order has been placed and is waiting for confirmation from The Urban Tadka.</p>
      <div className="reference-card">
        <div>
          <span>Order reference</span>
          <strong>#DE-1049</strong>
        </div>
        <Badge tone="warning">Awaiting confirmation</Badge>
        <hr />
        <div>
          <span>Order mode</span>
          <b>Takeaway</b>
        </div>
        <div>
          <span>Estimated preparation</span>
          <b>Illustrative: 25–30 min</b>
        </div>
        <div>
          <span>Payment</span>
          <b>UPI</b>
        </div>
      </div>
      <div className="success-actions">
        <Button onClick={() => go("tracking")}>View order status</Button>
        <Button variant="outline" onClick={() => go("menu")}>
          Back to menu
        </Button>
      </div>
      <small>Preparation estimates are illustrative and confirmed by restaurant staff.</small>
    </main>
  );
}

function Tracking({ go }: { go: (p: CustomerPage) => void }) {
  const steps = ["Placed", "Confirmed", "Preparing", "Ready for pickup", "Completed"];
  const [cancel, setCancel] = useState(false);
  const [requested, setRequested] = useState(false);
  return (
    <main className="page-shell tracking-page">
      <div className="order-head">
        <div>
          <div className="breadcrumbs">
            My orders <span>/</span> #DE-1049
          </div>
          <h1>Order status</h1>
          <p>Takeaway · Today, 1:04 PM</p>
        </div>
        <Badge tone="info">Preparing</Badge>
      </div>
      <section className="tracker-card">
        <div className="prep-time">
          <span>
            <Icon name="clock" />
          </span>
          <div>
            <small>Illustrative ready time</small>
            <strong>1:30 PM</strong>
          </div>
          <p>The kitchen is preparing your order</p>
        </div>
        <div className="progress-track">
          {steps.map((s, i) => (
            <div className={`progress-step ${i <= 2 ? "done" : ""}`} key={s}>
              <span>{i < 2 ? <Icon name="check" size={15} /> : i + 1}</span>
              <b>{s}</b>
              <small>
                {i === 0 ? "1:04 PM" : i === 1 ? "1:08 PM" : i === 2 ? "In progress" : "—"}
              </small>
            </div>
          ))}
        </div>
      </section>
      <div className="tracking-grid">
        <section className="detail-panel">
          <h2>Order details</h2>
          <div className="line-item">
            <span>1×</span>
            <p>
              Paneer Butter Masala<small>Medium spice</small>
            </p>
            <b>₹250</b>
          </div>
          <div className="line-item">
            <span>2×</span>
            <p>Butter Naan</p>
            <b>₹80</b>
          </div>
          <hr />
          <div className="total-line">
            <span>Total</span>
            <b>₹330</b>
          </div>
        </section>
        <section className="help-panel">
          <h2>Need help?</h2>
          <p>After an order is accepted, cancellation requests require staff approval.</p>
          {requested ? (
            <Badge tone="warning">Cancellation request pending</Badge>
          ) : (
            <Button variant="outline" onClick={() => setCancel(true)}>
              Request cancellation
            </Button>
          )}
          <button onClick={() => go("orders")}>View all orders</button>
        </section>
      </div>
      {cancel && (
        <div className="modal-backdrop">
          <div className="dialog">
            <button className="modal-close" onClick={() => setCancel(false)}>
              <Icon name="close" />
            </button>
            <h2>Request cancellation?</h2>
            <p>The restaurant has accepted this order, so staff approval is required.</p>
            <label>
              Reason
              <select>
                <option>Ordered by mistake</option>
                <option>Need to change items</option>
                <option>Plans changed</option>
              </select>
            </label>
            <div>
              <Button variant="outline" onClick={() => setCancel(false)}>
                Keep order
              </Button>
              <Button
                onClick={() => {
                  setRequested(true);
                  setCancel(false);
                }}
              >
                Send request
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Reservation() {
  const [step, setStep] = useState(1);
  const [time, setTime] = useState("7:30 PM");
  if (step === 3)
    return (
      <main className="success-page">
        <div className="success-icon">
          <Icon name="calendar" size={32} />
        </div>
        <p className="eyebrow">TABLE RESERVED</p>
        <h1>We’ll see you soon.</h1>
        <p>Your reservation at The Urban Tadka is confirmed.</p>
        <div className="reference-card">
          <div>
            <span>Reservation reference</span>
            <strong>#RS-2831</strong>
          </div>
          <Badge tone="success">Confirmed</Badge>
          <hr />
          <div>
            <span>Date & time</span>
            <b>Saturday, 28 June · {time}</b>
          </div>
          <div>
            <span>Party size</span>
            <b>4 guests</b>
          </div>
          <div>
            <span>Duration</span>
            <b>90 minutes</b>
          </div>
        </div>
        <div className="success-actions">
          <Button variant="outline" onClick={() => setStep(2)}>
            Modify reservation
          </Button>
          <Button variant="ghost">Cancel reservation</Button>
        </div>
        <small>Modify or cancel up to 2 hours before. A 15-minute grace period applies.</small>
      </main>
    );
  return (
    <main className="reservation-page">
      <section className="reservation-intro">
        <p className="eyebrow">RESERVATIONS</p>
        <h1>
          Your table,
          <br />
          <em>thoughtfully reserved.</em>
        </h1>
        <p>
          Plan a relaxed meal at The Urban Tadka. Reservations are free, with no advance payment.
        </p>
        <div className="reservation-points">
          <span>
            <Icon name="clock" /> 90-minute reservation
          </span>
          <span>
            <Icon name="check" /> No advance payment
          </span>
          <span>
            <Icon name="calendar" /> Modify up to 2 hours before
          </span>
        </div>
      </section>
      <section className="reservation-form">
        <div className="form-progress">
          <span className="active">1</span>
          <i></i>
          <span className={step > 1 ? "active" : ""}>2</span>
          <div>
            <b>{step === 1 ? "Find a table" : "Your details"}</b>
            <small>Step {step} of 2</small>
          </div>
        </div>
        {step === 1 ? (
          <>
            <div className="field-grid">
              <label>
                Date
                <input type="date" defaultValue="2025-06-28" />
              </label>
              <label>
                Party size
                <select defaultValue="4">
                  <option>2 guests</option>
                  <option value="4">4 guests</option>
                  <option>6 guests</option>
                </select>
              </label>
            </div>
            <label>Preferred time</label>
            <div className="time-grid">
              {["6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((t) => (
                <button className={time === t ? "selected" : ""} onClick={() => setTime(t)} key={t}>
                  {t}
                </button>
              ))}
            </div>
            <div className="sample-note">
              Availability shown is sample prototype data and can be configured by restaurant staff.
            </div>
            <Button className="full-btn" onClick={() => setStep(2)}>
              Continue to details <Icon name="arrow" />
            </Button>
          </>
        ) : (
          <>
            <button className="back-link" onClick={() => setStep(1)}>
              ← Change date or time
            </button>
            <div className="selected-slot">
              <Icon name="calendar" />
              <div>
                <small>Saturday, 28 June</small>
                <b>{time} · 4 guests</b>
              </div>
              <Badge tone="success">Available</Badge>
            </div>
            <div className="field-grid">
              <label>
                Full name
                <input placeholder="Your name" />
              </label>
              <label>
                Mobile number
                <input placeholder="+91 98765 43210" />
              </label>
              <label className="full">
                Email <small>Optional</small>
                <input placeholder="you@example.com" />
              </label>
              <label className="full">
                Special requests <small>Optional</small>
                <textarea placeholder="Accessibility, occasion or seating request" />
              </label>
            </div>
            <Button className="full-btn" onClick={() => setStep(3)}>
              Confirm free reservation
            </Button>
            <p className="form-terms">
              By confirming, you acknowledge the 90-minute duration and 15-minute grace period.
            </p>
          </>
        )}
      </section>
    </main>
  );
}

function MyAccount({ go }: { go: (p: CustomerPage) => void }) {
  return (
    <main className="page-shell account-page">
      <div className="profile-banner">
        <div className="avatar">AS</div>
        <div>
          <p>Welcome back</p>
          <h1>Ananya Sharma</h1>
          <span>+91 98765 43210 · ananya@example.com</span>
        </div>
        <Button variant="outline">Edit profile</Button>
      </div>
      <div className="account-tabs">
        <button className="active">Orders</button>
        <button>Reservations</button>
        <button>Profile</button>
      </div>
      <section className="current-order">
        <div>
          <Badge tone="info">Preparing</Badge>
          <h2>Order #DE-1049</h2>
          <p>2 items · Takeaway · ₹330</p>
        </div>
        <div className="mini-progress">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <Button onClick={() => go("tracking")}>Track order</Button>
      </section>
      <h2 className="subheading">Order history</h2>
      <div className="history-list">
        {orders.slice(1, 4).map((o) => (
          <article key={o.ref}>
            <div className="history-icon">
              <Icon name="order" />
            </div>
            <div>
              <b>{o.ref}</b>
              <p>
                {o.items} · {o.mode}
              </p>
            </div>
            <span>
              {o.time}
              <small>24 Jun 2025</small>
            </span>
            <Badge tone={o.tone}>{o.status}</Badge>
            <Icon name="chevron" />
          </article>
        ))}
      </div>
    </main>
  );
}

function CustomerFooter({ switchPortal }: { switchPortal: (p: Portal) => void }) {
  return (
    <footer className="customer-footer">
      <div>
        <Logo light />
        <p>Restaurant ordering and reservations, made refreshingly simple.</p>
      </div>
      <div>
        <b>Explore</b>
        <a>Menu</a>
        <a>Reservations</a>
        <a>My orders</a>
      </div>
      <div>
        <b>Visit us</b>
        <p>
          The Urban Tadka
          <br />
          Koregaon Park, Pune
          <br />
          Maharashtra, India
        </p>
      </div>
      <div>
        <b>Prototype portals</b>
        <button onClick={() => switchPortal("staff")}>Staff portal</button>
        <button onClick={() => switchPortal("kitchen")}>Kitchen board</button>
        <button onClick={() => switchPortal("admin")}>Administration</button>
      </div>
      <small>© 2025 DineEase. Portfolio prototype with illustrative data.</small>
    </footer>
  );
}

const navConfig = {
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

function AppShell({
  portal,
  page,
  setPage,
  children,
  switchPortal,
}: {
  portal: "staff" | "kitchen" | "admin";
  page: string;
  setPage: (p: any) => void;
  children: React.ReactNode;
  switchPortal: (p: Portal) => void;
}) {
  const labels = { staff: "Staff operations", kitchen: "Kitchen display", admin: "Administration" };
  const nav = navConfig[portal];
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
              {n.id === "orders" && portal === "staff" && <i>4</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => switchPortal("customer")}>
            <Icon name="logout" /> Exit to customer site
          </button>
          <div>
            <span>AS</span>
            <p>
              <b>{portal === "admin" ? "Arjun Shah" : "Priya Kulkarni"}</b>
              <small>
                {portal === "admin"
                  ? "Administrator"
                  : portal === "kitchen"
                    ? "Kitchen staff"
                    : "Restaurant manager"}
              </small>
            </p>
            <Icon name="chevron" />
          </div>
        </div>
      </aside>
      <div className="ops-main">
        <header className="ops-header">
          <div>
            <h1>{nav.find((n) => n.id === page)?.label}</h1>
            <span>Thursday, 26 June 2025</span>
          </div>
          <div>
            <span className="prototype-tag">Illustrative prototype data</span>
            <button className="icon-btn">
              <Icon name="bell" />
              <i></i>
            </button>
            <div className="avatar small">PK</div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

function StaffPortal({ switchPortal }: { switchPortal: (p: Portal) => void }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [page, setPage] = useState<StaffPage>("dashboard");
  const [selectedOrder, setSelectedOrder] = useState<(typeof orders)[number] | null>(null);
  if (!authenticated)
    return (
      <RoleLogin
        title="Staff operations"
        description="Sign in to manage orders, reservations and restaurant service."
        role="Restaurant Manager"
        onLogin={() => setAuthenticated(true)}
        onBack={() => switchPortal("customer")}
      />
    );
  return (
    <AppShell portal="staff" page={page} setPage={setPage} switchPortal={switchPortal}>
      {page === "dashboard" && <StaffDashboard go={setPage} select={setSelectedOrder} />}
      {page === "orders" && <OrderManagement select={setSelectedOrder} />}
      {page === "reservations" && <ReservationManagement />}
      {page === "menu" && <MenuManagement />}
      {page === "customers" && <Customers />}
      {page === "settings" && <Settings />}
      {selectedOrder && (
        <OrderDrawer
          order={selectedOrder}
          close={() => setSelectedOrder(null)}
          kitchen={() => {
            setSelectedOrder(null);
            switchPortal("kitchen");
          }}
        />
      )}
    </AppShell>
  );
}

function KpiCard({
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

function StaffDashboard({ go, select }: { go: (p: StaffPage) => void; select: (o: any) => void }) {
  return (
    <main className="ops-content">
      <div className="welcome-row">
        <div>
          <h2>Good afternoon, Priya.</h2>
          <p>Here’s what’s happening at The Urban Tadka today.</p>
        </div>
        <div>
          <Button variant="outline" onClick={() => go("reservations")}>
            <Icon name="calendar" /> New reservation
          </Button>
          <Button onClick={() => go("orders")}>
            <Icon name="plus" /> Create order
          </Button>
        </div>
      </div>
      <div className="kpi-grid staff-kpis">
        <KpiCard label="Total orders today" value="48" delta="↑ 12% vs yesterday" icon="order" />
        <KpiCard
          label="Pending orders"
          value="4"
          delta="Needs attention"
          icon="clock"
          tone="amber"
        />
        <KpiCard label="Completed orders" value="37" delta="77% completion" icon="check" />
        <KpiCard
          label="Active reservations"
          value="12"
          delta="Next at 7:00 PM"
          icon="calendar"
          tone="blue"
        />
        <KpiCard label="Revenue today" value="₹24,680" delta="Illustrative total" icon="report" />
      </div>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <PanelHead title="Order trend" link="Last 7 days" />
          <BarChart />
        </section>
        <section className="panel alert-panel">
          <PanelHead title="Operational alerts" link="3 active" />
          <div className="alert warning">
            <span>!</span>
            <div>
              <b>4 orders awaiting confirmation</b>
              <p>Oldest waiting for 7 minutes</p>
            </div>
            <button onClick={() => go("orders")}>Review</button>
          </div>
          <div className="alert error">
            <span>!</span>
            <div>
              <b>2 items marked unavailable</b>
              <p>Hidden from customer menu</p>
            </div>
            <button onClick={() => go("menu")}>View</button>
          </div>
          <div className="alert info">
            <span>i</span>
            <div>
              <b>Reservation capacity</b>
              <p>8:00 PM is nearing sample capacity</p>
            </div>
          </div>
        </section>
      </div>
      <div className="dashboard-grid lower">
        <section className="panel recent">
          <PanelHead title="Recent orders" link="View all" onClick={() => go("orders")} />
          <OrderTable rows={orders} select={select} />
        </section>
        <section className="panel upcoming">
          <PanelHead
            title="Upcoming reservations"
            link="View calendar"
            onClick={() => go("reservations")}
          />
          {[
            ["7:00 PM", "Vikram Singh", "4 guests", "T-08"],
            ["7:30 PM", "Sneha Iyer", "2 guests", "T-12"],
            ["8:00 PM", "Kabir Desai", "6 guests", "Unassigned"],
          ].map((r, i) => (
            <div className="reservation-row" key={r[1]}>
              <span>{r[0]}</span>
              <div className="avatar small">
                {r[1]
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </div>
              <p>
                <b>{r[1]}</b>
                <small>{r[2]}</small>
              </p>
              <Badge tone={i === 2 ? "warning" : "success"}>{r[3]}</Badge>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

const PanelHead = ({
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
    <button onClick={onClick}>
      {link}
      {onClick && <Icon name="chevron" size={14} />}
    </button>
  </header>
);
function BarChart() {
  const data = [42, 55, 39, 68, 63, 78, 72];
  return (
    <div className="bar-chart">
      <div className="y-labels">
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>
      <div className="bars">
        {data.map((v, i) => (
          <div key={i}>
            <i style={{ height: `${v}%` }}>
              <b>{v}</b>
            </i>
            <span>{["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Today"][i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrderTable({ rows, select }: { rows: any[]; select: (o: any) => void }) {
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
          {rows.map((o) => (
            <tr key={o.ref} onClick={() => select(o)}>
              <td>
                <b>{o.ref}</b>
                <small>{o.items}</small>
              </td>
              <td>{o.customer}</td>
              <td>{o.mode}</td>
              <td>{o.time}</td>
              <td>{o.payment}</td>
              <td>
                <Badge tone={o.tone}>{o.status}</Badge>
              </td>
              <td>
                <Icon name="chevron" size={16} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrderManagement({ select }: { select: (o: any) => void }) {
  const [filter, setFilter] = useState("All orders");
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input placeholder="Search order or customer" />
        </div>
        <Button>
          <Icon name="plus" /> Create order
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
        ].map((f, i) => (
          <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
            {f}
            {i === 1 && <span>4</span>}
            {i === 6 && <span>1</span>}
          </button>
        ))}
      </div>
      <section className="panel orders-panel">
        <div className="table-tools">
          <span>48 orders today</span>
          <div>
            <button>
              <Icon name="calendar" /> Today
            </button>
            <button>Filters</button>
          </div>
        </div>
        <OrderTable
          rows={filter === "Preparing" ? orders.filter((o) => o.status === "Preparing") : orders}
          select={select}
        />
      </section>
    </main>
  );
}

function OrderDrawer({
  order,
  close,
  kitchen,
}: {
  order: any;
  close: () => void;
  kitchen: () => void;
}) {
  const [confirmed, setConfirmed] = useState(order.status !== "New");
  return (
    <div className="drawer-backdrop" onMouseDown={close}>
      <aside className="order-drawer" onMouseDown={(e) => e.stopPropagation()}>
        <header>
          <div>
            <span>ORDER DETAILS</span>
            <h2>{order.ref}</h2>
            <p>
              {order.time} · {order.mode}
            </p>
          </div>
          <button onClick={close}>
            <Icon name="close" />
          </button>
        </header>
        <div className="drawer-status">
          <Badge tone={confirmed ? "info" : "warning"}>
            {confirmed ? "Confirmed" : "New order"}
          </Badge>
          <small>{confirmed ? "Sent to kitchen" : "Awaiting staff confirmation"}</small>
        </div>
        <section>
          <h3>Customer</h3>
          <div className="customer-line">
            <div className="avatar small">AM</div>
            <p>
              <b>{order.customer}</b>
              <span>+91 98220 34567</span>
            </p>
            <button>Contact</button>
          </div>
        </section>
        <section>
          <h3>Order items</h3>
          <div className="drawer-item">
            <span>1×</span>
            <p>
              <b>Paneer Butter Masala</b>
              <small>Medium spice · No onion</small>
            </p>
            <b>₹250</b>
          </div>
          <div className="drawer-item">
            <span>2×</span>
            <p>
              <b>Butter Naan</b>
            </p>
            <b>₹80</b>
          </div>
          <div className="total-line">
            <span>Total</span>
            <b>₹330</b>
          </div>
        </section>
        <section>
          <h3>Payment</h3>
          <div className="two-col">
            <span>{order.payment}</span>
            <Badge tone="success">Paid</Badge>
          </div>
        </section>
        <section>
          <h3>Order timeline</h3>
          <div className="timeline">
            <i></i>
            <div>
              <b>Order placed</b>
              <span>12:42 PM</span>
            </div>
            <i className={confirmed ? "active" : ""}></i>
            <div>
              <b>{confirmed ? "Order confirmed" : "Awaiting confirmation"}</b>
              <span>{confirmed ? "12:45 PM" : "Pending"}</span>
            </div>
          </div>
        </section>
        <footer>
          {confirmed ? (
            <>
              <Button variant="outline">Review cancellation</Button>
              <Button onClick={kitchen}>View kitchen status</Button>
            </>
          ) : (
            <>
              <Button variant="danger">Reject order</Button>
              <Button onClick={() => setConfirmed(true)}>Confirm & send to kitchen</Button>
            </>
          )}
        </footer>
      </aside>
    </div>
  );
}

function ReservationManagement() {
  const [view, setView] = useState("Calendar");
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="segmented">
          <button
            className={view === "Calendar" ? "active" : ""}
            onClick={() => setView("Calendar")}
          >
            Calendar
          </button>
          <button className={view === "List" ? "active" : ""} onClick={() => setView("List")}>
            List
          </button>
        </div>
        <div>
          <Button variant="outline">
            <Icon name="calendar" /> Today
          </Button>
          <Button>
            <Icon name="plus" /> Add reservation
          </Button>
        </div>
      </div>
      <section className="panel reservation-board">
        <header>
          <button>‹</button>
          <h3>June 2025</h3>
          <button>›</button>
          <span>Sample availability · Approx. 20 tables</span>
        </header>
        <div className="calendar-week">
          {["MON 23", "TUE 24", "WED 25", "THU 26", "FRI 27", "SAT 28", "SUN 29"].map((d, i) => (
            <div className={i === 3 ? "today" : ""} key={d}>
              {d.split(" ")[0]}
              <b>{d.split(" ")[1]}</b>
            </div>
          ))}
        </div>
        <div className="schedule">
          <div className="times">
            {["6 PM", "7 PM", "8 PM", "9 PM", "10 PM"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          {[0, 1, 2, 3, 4, 5, 6].map((day) => (
            <div className="day-column" key={day}>
              {day === 3 && (
                <>
                  <article style={{ top: "18%" }}>
                    <b>Vikram Singh</b>
                    <span>4 guests · T-08</span>
                  </article>
                  <article className="gold" style={{ top: "43%" }}>
                    <b>Sneha Iyer</b>
                    <span>2 guests · T-12</span>
                  </article>
                  <article style={{ top: "68%" }}>
                    <b>Kabir Desai</b>
                    <span>6 guests · Unassigned</span>
                  </article>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
      <div className="rule-note">
        <Icon name="clock" />
        <div>
          <b>Reservation rules</b>
          <p>
            90-minute duration · Free booking · Modify/cancel up to 2 hours before · 15-minute grace
            period before no-show release
          </p>
        </div>
      </div>
    </main>
  );
}

function MenuManagement() {
  const [available, setAvailable] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: false,
  });
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Menu catalogue</h2>
          <p>Availability changes are reflected on the customer menu.</p>
        </div>
        <Button>
          <Icon name="plus" /> Add menu item
        </Button>
      </div>
      <div className="menu-admin-layout">
        <aside className="panel category-admin">
          <h3>Categories</h3>
          {[
            "All items",
            "Indian",
            "Chinese",
            "Continental",
            "Starters",
            "Main course",
            "Breads",
            "Desserts",
            "Beverages",
          ].map((c, i) => (
            <button className={i === 0 ? "active" : ""} key={c}>
              {c}
              <span>{i === 0 ? "24" : i + 2}</span>
            </button>
          ))}
          <Button variant="ghost">
            <Icon name="plus" /> Add category
          </Button>
        </aside>
        <section className="panel">
          <div className="table-tools">
            <div className="search">
              <Icon name="search" />
              <input placeholder="Search menu items" />
            </div>
            <button>Sort: Recently updated</button>
          </div>
          <div className="menu-admin-list">
            {dishes.map((d) => (
              <article key={d.id}>
                <div className="admin-dish-img" style={{ backgroundPosition: d.pos }}></div>
                <div>
                  <span className="veg-dot"></span>
                  <b>{d.name}</b>
                  <small>{d.category}</small>
                </div>
                <strong>₹{d.price}</strong>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={available[d.id]}
                    onChange={() => setAvailable((v) => ({ ...v, [d.id]: !v[d.id] }))}
                  />
                  <i></i>
                </label>
                <Badge tone={available[d.id] ? "success" : "neutral"}>
                  {available[d.id] ? "Available" : "Out of stock"}
                </Badge>
                <button>•••</button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function Customers() {
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div className="search">
          <Icon name="search" />
          <input placeholder="Search customer records" />
        </div>
        <button className="filter-button">All customers</button>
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
              {[
                ["Ananya Sharma", "+91 98765 43210", "8", "3", "Today"],
                ["Aarav Mehta", "+91 98220 34567", "5", "1", "Today"],
                ["Nisha Rao", "+91 97654 22310", "12", "4", "24 Jun"],
                ["Rohan Shah", "+91 99887 66221", "3", "2", "22 Jun"],
              ].map((c) => (
                <tr key={c[0]}>
                  <td>
                    <b>{c[0]}</b>
                  </td>
                  <td>{c[1]}</td>
                  <td>{c[2]}</td>
                  <td>{c[3]}</td>
                  <td>{c[4]}</td>
                  <td>
                    <Icon name="chevron" size={16} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
function Settings() {
  return (
    <main className="ops-content">
      <div className="settings-grid">
        <section className="panel profile-card">
          <div className="avatar">PK</div>
          <h2>Priya Kulkarni</h2>
          <p>Restaurant Manager</p>
          <Badge tone="success">Active account</Badge>
        </section>
        <section className="panel settings-form">
          <h2>Profile information</h2>
          <div className="field-grid">
            <label>
              Full name
              <input defaultValue="Priya Kulkarni" />
            </label>
            <label>
              Email
              <input defaultValue="priya@urbantadka.example" />
            </label>
            <label>
              Role
              <input value="Restaurant Manager" disabled />
            </label>
            <label>
              Mobile
              <input defaultValue="+91 98220 11223" />
            </label>
          </div>
          <Button>Save changes</Button>
          <hr />
          <h2>Password & security</h2>
          <p>Update your password regularly to keep your account secure.</p>
          <Button variant="outline">Change password</Button>
        </section>
      </div>
    </main>
  );
}

function KitchenPortal({ switchPortal }: { switchPortal: (p: Portal) => void }) {
  const [page, setPage] = useState<KitchenPage>("board");
  const [status, setStatus] = useState<Record<string, string>>({
    "#DE-1048": "new",
    "#DE-1047": "preparing",
    "#DE-1046": "ready",
    "#DE-1044": "new",
    "#DE-1043": "preparing",
  });
  const cards = [
    {
      ref: "#DE-1048",
      time: "12:42 PM",
      elapsed: "7 min",
      items: ["1× Paneer Butter Masala", "2× Butter Naan"],
      note: "Medium spice · No onion",
    },
    {
      ref: "#DE-1044",
      time: "12:37 PM",
      elapsed: "12 min",
      items: ["2× Veg Fried Rice", "1× Masala Papad"],
      note: "One rice without spring onion",
    },
    {
      ref: "#DE-1047",
      time: "12:34 PM",
      elapsed: "15 min",
      items: ["1× Hakka Noodles", "1× White Sauce Pasta"],
      note: "Pasta: extra vegetables",
    },
    {
      ref: "#DE-1043",
      time: "12:28 PM",
      elapsed: "21 min",
      items: ["2× Paneer Butter Masala", "4× Butter Naan"],
      note: "No special instructions",
    },
    {
      ref: "#DE-1046",
      time: "12:19 PM",
      elapsed: "30 min",
      items: ["1× Veg Fried Rice", "2× Butter Naan"],
      note: "Pack separately",
    },
  ];
  const advance = (ref: string) =>
    setStatus((s) => ({
      ...s,
      [ref]: s[ref] === "new" ? "preparing" : s[ref] === "preparing" ? "ready" : "completed",
    }));
  return (
    <AppShell portal="kitchen" page={page} setPage={setPage} switchPortal={switchPortal}>
      {page === "board" ? (
        <main className="kitchen-content">
          <div className="kitchen-summary">
            <span>
              <i className="dot new"></i>New{" "}
              <b>{Object.values(status).filter((x) => x === "new").length}</b>
            </span>
            <span>
              <i className="dot prep"></i>Preparing{" "}
              <b>{Object.values(status).filter((x) => x === "preparing").length}</b>
            </span>
            <span>
              <i className="dot ready"></i>Ready{" "}
              <b>{Object.values(status).filter((x) => x === "ready").length}</b>
            </span>
            <small>Last updated just now</small>
          </div>
          <div className="kanban">
            {[
              ["new", "New confirmed"],
              ["preparing", "Preparing"],
              ["ready", "Ready for pickup"],
            ].map(([key, label]) => (
              <section className={`kanban-column ${key}`} key={key}>
                <header>
                  <h2>{label}</h2>
                  <span>{Object.values(status).filter((x) => x === key).length}</span>
                </header>
                <div>
                  {cards
                    .filter((c) => status[c.ref] === key)
                    .map((c) => (
                      <KitchenCard
                        key={c.ref}
                        card={c}
                        status={key}
                        advance={() => advance(c.ref)}
                      />
                    ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      ) : (
        <KitchenHistory />
      )}
    </AppShell>
  );
}

function KitchenCard({
  card,
  status,
  advance,
}: {
  card: any;
  status: string;
  advance: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className="kitchen-card">
      <header>
        <div>
          <h3>{card.ref}</h3>
          <span>Takeaway</span>
        </div>
        <div>
          <b>{card.elapsed}</b>
          <small>elapsed</small>
        </div>
      </header>
      <div className="kitchen-items">
        {card.items.map((x: string) => (
          <p key={x}>{x}</p>
        ))}
      </div>
      <div className="kitchen-note">
        <b>Kitchen note</b>
        <p>{card.note}</p>
      </div>
      <footer>
        <button onClick={() => setOpen(!open)}>View details</button>
        <Button onClick={advance}>
          {status === "new"
            ? "Start preparation"
            : status === "preparing"
              ? "Mark ready"
              : "Complete order"}{" "}
          <Icon name="arrow" />
        </Button>
      </footer>
      {open && (
        <div className="kitchen-expanded">
          <span>Ordered {card.time}</span>
          <span>Payment confirmed</span>
          <span>Staff confirmed</span>
        </div>
      )}
    </article>
  );
}
function KitchenHistory() {
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Completed orders</h2>
          <p>Preparation and hand-off timestamps for today.</p>
        </div>
        <Button variant="outline">
          <Icon name="calendar" /> Today
        </Button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Started</th>
                <th>Ready</th>
                <th>Prep time</th>
                <th>Completed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["#DE-1042", "11:54 AM", "12:14 PM", "20 min", "12:21 PM"],
                ["#DE-1041", "11:42 AM", "12:05 PM", "23 min", "12:09 PM"],
                ["#DE-1040", "11:30 AM", "11:48 AM", "18 min", "11:55 AM"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((x) => (
                    <td key={x}>
                      <b>{x}</b>
                    </td>
                  ))}
                  <td>
                    <Badge tone="success">Completed</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function AdminPortal({ switchPortal }: { switchPortal: (p: Portal) => void }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [page, setPage] = useState<AdminPage>("overview");
  if (!authenticated)
    return (
      <RoleLogin
        title="Management console"
        description="Secure access to business performance, users and configuration."
        role="Administrator"
        onLogin={() => setAuthenticated(true)}
        onBack={() => switchPortal("customer")}
      />
    );
  return (
    <AppShell portal="admin" page={page} setPage={setPage} switchPortal={switchPortal}>
      {page === "overview" && <AdminOverview go={setPage} />} {page === "users" && <UserRoles />}
      {page === "reports" && <Reports />}
      {page === "configuration" && <Configuration />}
      {page === "activity" && <Activity />}
    </AppShell>
  );
}
function AdminOverview({ go }: { go: (p: AdminPage) => void }) {
  return (
    <main className="ops-content">
      <div className="welcome-row">
        <div>
          <h2>Business at a glance</h2>
          <p>Performance overview for The Urban Tadka · Single outlet</p>
        </div>
        <Button variant="outline">
          <Icon name="calendar" /> 1–26 June 2025
        </Button>
      </div>
      <div className="kpi-grid admin-kpis">
        <KpiCard label="Total orders" value="1,248" delta="↑ 8.2% vs prior period" icon="order" />
        <KpiCard label="Total revenue" value="₹6.84L" delta="Illustrative revenue" icon="report" />
        <KpiCard
          label="Average order value"
          value="₹548"
          delta="↑ ₹24 vs prior period"
          icon="cart"
          tone="blue"
        />
        <KpiCard
          label="Reservation utilization"
          value="68%"
          delta="Sample configured capacity"
          icon="calendar"
          tone="amber"
        />
        <KpiCard
          label="Cancellation rate"
          value="3.2%"
          delta="↓ 0.4 percentage points"
          icon="close"
        />
        <KpiCard
          label="Payment success"
          value="96.8%"
          delta="Digital payment attempts"
          icon="check"
        />
      </div>
      <div className="dashboard-grid admin-charts">
        <section className="panel chart-panel wide">
          <PanelHead title="Daily sales trend" link="Revenue" />
          <div className="sales-chart">
            <div className="chart-legend">
              <span>
                <i></i>Revenue
              </span>
              <b>
                ₹1.92L <small>last 7 days</small>
              </b>
            </div>
            <svg viewBox="0 0 700 190" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#173f35" stopOpacity=".2" />
                  <stop offset="1" stopColor="#173f35" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 150 C70 140 90 95 155 112 S250 145 305 90 S405 55 470 82 S570 110 700 28 L700 190 L0 190Z"
                fill="url(#fade)"
              />
              <path
                d="M0 150 C70 140 90 95 155 112 S250 145 305 90 S405 55 470 82 S570 110 700 28"
                fill="none"
                stroke="#173f35"
                strokeWidth="3"
              />
            </svg>
            <div className="x-labels">
              {["20 Jun", "21 Jun", "22 Jun", "23 Jun", "24 Jun", "25 Jun", "26 Jun"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </section>
        <section className="panel">
          <PanelHead title="Order status" link="Today" />
          <div className="donut-wrap">
            <div className="donut">
              <span>
                <b>48</b>
                <small>orders</small>
              </span>
            </div>
            <div className="legend">
              {[
                ["Completed", "77%"],
                ["Preparing", "10%"],
                ["New / confirmed", "8%"],
                ["Cancelled", "5%"],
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
          <PanelHead title="Revenue by menu category" link="This month" />
          <div className="horizontal-bars">
            {[
              ["Indian", "₹2.62L", 85],
              ["Chinese", "₹1.84L", 63],
              ["Continental", "₹1.38L", 48],
              ["Beverages", "₹68K", 26],
              ["Desserts", "₹32K", 14],
            ].map((x) => (
              <div key={x[0]}>
                <span>{x[0]}</span>
                <i>
                  <em style={{ width: `${x[2]}%` }}></em>
                </i>
                <b>{x[1]}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="panel report-links">
          <PanelHead title="Reports" link="View all" onClick={() => go("reports")} />
          {["Daily sales report", "Reservation report", "Kitchen performance"].map((x, i) => (
            <button key={x}>
              <span>
                <Icon name={i === 1 ? "calendar" : i === 2 ? "clock" : "report"} />
              </span>
              <p>
                <b>{x}</b>
                <small>Updated today</small>
              </p>
              <Icon name="chevron" />
            </button>
          ))}
        </section>
      </div>
    </main>
  );
}
function UserRoles() {
  const [modal, setModal] = useState(false);
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Users & role access</h2>
          <p>Manage accounts for this restaurant and customer portal.</p>
        </div>
        <Button onClick={() => setModal(true)}>
          <Icon name="plus" /> Add user
        </Button>
      </div>
      <div className="role-cards">
        {[
          ["Administrator", "2", "Full system access"],
          ["Restaurant Manager", "3", "Operations & reports"],
          ["Cashier", "5", "Orders & reservations"],
          ["Kitchen Staff", "8", "Kitchen operations"],
          ["Customer", "842", "Personal account access"],
        ].map((r) => (
          <article key={r[0]}>
            <span>
              <Icon name="users" />
            </span>
            <b>{r[1]}</b>
            <h3>{r[0]}</h3>
            <p>{r[2]}</p>
            <button>View permissions</button>
          </article>
        ))}
      </div>
      <section className="panel">
        <div className="table-tools">
          <div className="search">
            <Icon name="search" />
            <input placeholder="Search users" />
          </div>
          <button>All roles</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last active</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Arjun Shah", "Administrator", "Active", "Now"],
                ["Priya Kulkarni", "Restaurant Manager", "Active", "2 min ago"],
                ["Rahul Patil", "Cashier", "Active", "8 min ago"],
                ["Maya Nair", "Kitchen Staff", "Active", "Now"],
                ["Dev More", "Kitchen Staff", "Inactive", "18 Jun"],
              ].map((u) => (
                <tr key={u[0]}>
                  <td>
                    <b>{u[0]}</b>
                    <small>{u[0].toLowerCase().replace(" ", ".")}@urbantadka.example</small>
                  </td>
                  <td>{u[1]}</td>
                  <td>
                    <Badge tone={u[2] === "Active" ? "success" : "neutral"}>{u[2]}</Badge>
                  </td>
                  <td>{u[3]}</td>
                  <td>•••</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {modal && (
        <div className="modal-backdrop">
          <div className="dialog">
            <button className="modal-close" onClick={() => setModal(false)}>
              <Icon name="close" />
            </button>
            <h2>Add team member</h2>
            <p>Create access for restaurant operations.</p>
            <label>
              Full name
              <input placeholder="Team member name" />
            </label>
            <label>
              Role
              <select>
                <option>Restaurant Manager</option>
                <option>Cashier</option>
                <option>Kitchen Staff</option>
              </select>
            </label>
            <div>
              <Button variant="outline" onClick={() => setModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModal(false)}>Send invite</Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
function Reports() {
  const [report, setReport] = useState("Daily Sales");
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>Business reports</h2>
          <p>Illustrative data for analysis and portfolio demonstration.</p>
        </div>
        <div>
          <Button variant="outline">
            <Icon name="calendar" /> 1–26 June
          </Button>
          <Button>Export report</Button>
        </div>
      </div>
      <div className="report-tabs">
        {["Daily Sales", "Order Summary", "Reservations", "Payments", "Kitchen Performance"].map(
          (r) => (
            <button className={report === r ? "active" : ""} onClick={() => setReport(r)} key={r}>
              {r}
            </button>
          ),
        )}
      </div>
      <div className="kpi-grid report-kpis">
        <KpiCard
          label={report === "Reservations" ? "Total reservations" : "Gross sales"}
          value={report === "Reservations" ? "286" : "₹24,680"}
          delta="Selected period"
          icon="report"
        />
        <KpiCard
          label={report === "Kitchen Performance" ? "Avg. preparation" : "Orders"}
          value={report === "Kitchen Performance" ? "21 min" : "48"}
          delta="Illustrative metric"
          icon="order"
        />
        <KpiCard
          label={report === "Payments" ? "Payment success" : "Avg. order value"}
          value={report === "Payments" ? "96.8%" : "₹514"}
          delta="Sample data"
          icon="check"
        />
      </div>
      <section className="panel report-detail">
        <PanelHead title={`${report} trend`} link="Daily" />
        <BarChart />
      </section>
      <section className="panel">
        <PanelHead title={`${report} details`} link="Showing 5 rows" />
        <OrderTable rows={orders} select={() => {}} />
      </section>
    </main>
  );
}
function Configuration() {
  const [tab, setTab] = useState("Restaurant profile");
  return (
    <main className="ops-content">
      <div className="config-layout">
        <aside className="panel">
          {[
            "Restaurant profile",
            "Menu configuration",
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
          <p>Values below are configurable examples and not finalized operational rules.</p>
          {tab === "Restaurant profile" ? (
            <div className="field-grid">
              <label>
                Restaurant name
                <input defaultValue="The Urban Tadka" />
              </label>
              <label>
                Outlet type
                <input value="Single restaurant outlet" readOnly />
              </label>
              <label>
                City
                <input defaultValue="Pune" />
              </label>
              <label>
                State
                <input defaultValue="Maharashtra" />
              </label>
              <label className="full">
                Contact address
                <textarea defaultValue="Koregaon Park, Pune, Maharashtra" />
              </label>
              <label>
                Primary cuisine
                <input defaultValue="Indian, Chinese, Continental" />
              </label>
              <label>
                Approximate tables
                <input defaultValue="20 (configurable)" />
              </label>
            </div>
          ) : tab === "Ordering settings" ? (
            <div className="setting-list">
              <Setting title="Takeaway orders" text="Accept customer pickup orders" on />
              <Setting title="Dine-in workflow" text="Pending final business configuration" />
              <Setting title="Home delivery" text="Deferred from initial release" disabled />
              <Setting
                title="Manual confirmation"
                text="Staff must confirm before kitchen preparation"
                on
              />
            </div>
          ) : tab === "Reservation settings" ? (
            <div className="field-grid">
              <label>
                Reservation duration
                <input defaultValue="90 minutes" />
              </label>
              <label>
                Grace period
                <input defaultValue="15 minutes" />
              </label>
              <label>
                Modification window
                <input defaultValue="Up to 2 hours before" />
              </label>
              <label>
                Advance payment
                <input value="Not required" readOnly />
              </label>
              <label className="full">
                Availability note
                <textarea defaultValue="Table capacity and opening hours remain configurable by restaurant staff." />
              </label>
            </div>
          ) : (
            <div className="setting-list">
              <Setting title="UPI" text="Accept UPI payments" on />
              <Setting title="Debit / Credit Card" text="Accept secure card payments" on />
              <Setting
                title="Cash at Restaurant"
                text="Accept payment at pickup or restaurant"
                on
              />
            </div>
          )}
          <Button>Save configuration</Button>
        </section>
      </div>
    </main>
  );
}
function Setting({
  title,
  text,
  on = false,
  disabled = false,
}: {
  title: string;
  text: string;
  on?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className={`setting-row ${disabled ? "disabled" : ""}`}>
      <div>
        <b>{title}</b>
        <p>{text}</p>
      </div>
      <label className="switch">
        <input type="checkbox" defaultChecked={on} disabled={disabled} />
        <i></i>
      </label>
    </div>
  );
}
function Activity() {
  return (
    <main className="ops-content">
      <div className="toolbar">
        <div>
          <h2>System activity</h2>
          <p>Operational changes across the restaurant workspace.</p>
        </div>
        <button className="filter-button">All activity</button>
      </div>
      <section className="panel activity-list">
        {[
          ["order", "Order #DE-1047 marked Preparing", "Maya Nair · Kitchen Staff", "2 min ago"],
          ["calendar", "Reservation #RS-2829 modified", "Priya Kulkarni · Manager", "12 min ago"],
          ["settings", "Paneer Tikka marked unavailable", "Rahul Patil · Cashier", "28 min ago"],
          ["users", "Kitchen Staff account activated", "Arjun Shah · Administrator", "1 hr ago"],
          ["check", "Payment confirmed for #DE-1046", "System notification", "1 hr ago"],
        ].map((a) => (
          <article key={a[1]}>
            <span>
              <Icon name={a[0]} />
            </span>
            <div>
              <b>{a[1]}</b>
              <p>{a[2]}</p>
            </div>
            <time>{a[3]}</time>
            <Icon name="chevron" size={16} />
          </article>
        ))}
      </section>
    </main>
  );
}

function EmptyState({
  title,
  text,
  onClick,
}: {
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <div className="empty-state">
      <span>
        <Icon name="search" size={30} />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Button onClick={onClick}>Browse menu</Button>
    </div>
  );
}

function RoleLogin({
  title,
  description,
  role,
  onLogin,
  onBack,
}: {
  title: string;
  description: string;
  role: string;
  onLogin: () => void;
  onBack: () => void;
}) {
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
        <small>DineEase · Single-outlet operations</small>
      </section>
      <section className="login-form-wrap">
        <button className="back-link" onClick={onBack}>
          ← Back to customer site
        </button>
        <form
          className="login-card"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <span className="login-icon">
            <Icon name="user" size={25} />
          </span>
          <h2>{title}</h2>
          <p>{description}</p>
          <Badge tone="success">{role} access</Badge>
          <label>
            Email or username
            <input
              required
              defaultValue={
                role === "Administrator" ? "admin@urbantadka.example" : "priya@urbantadka.example"
              }
            />
          </label>
          <label>
            Password
            <input required type="password" defaultValue="prototype" />
          </label>
          <div className="login-options">
            <label>
              <input type="checkbox" defaultChecked /> Remember me
            </label>
            <button type="button">Forgot password?</button>
          </div>
          <Button type="submit" className="full-btn">
            Sign in to workspace <Icon name="arrow" />
          </Button>
          <div className="prototype-login-note">
            <b>Interactive prototype</b>
            <span>
              Use the prefilled sample credentials to continue. No live account is created.
            </span>
          </div>
        </form>
      </section>
    </main>
  );
}

export default function App() {
  const [portal, setPortal] = useState<Portal>("customer");
  return (
    <>
      <PortalSwitcher portal={portal} setPortal={setPortal} />
      {portal === "customer" && <CustomerPortal switchPortal={setPortal} />}{" "}
      {portal === "staff" && <StaffPortal switchPortal={setPortal} />}{" "}
      {portal === "kitchen" && <KitchenPortal switchPortal={setPortal} />}{" "}
      {portal === "admin" && <AdminPortal switchPortal={setPortal} />}
    </>
  );
}
