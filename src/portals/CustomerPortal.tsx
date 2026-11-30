import React, { useEffect, useState } from "react";
import {
  Badge,
  Button,
  EmptyState,
  formatDishImageStyle,
  Icon,
  Logo,
} from "../components/SharedUI";
import { CustomerAuthModal } from "../components/CustomerAuthModal";
import {
  CATEGORY_PAIRINGS,
  CATEGORY_PREP_MINUTES,
  RESERVATION_SLOTS,
  SAMPLE_CATEGORIES,
  SAMPLE_CUSTOMIZATIONS,
  SAMPLE_MENU_ITEMS,
} from "../data/seedData";
import {
  checkReservationAvailability,
  prepareOrderOnServer,
  type AvailabilityResponse,
  type FloorTableStatus,
  type PrepareOrderResponse,
} from "../services/api";
import {
  canCustomerModifyReservation,
  createAtomicReservation,
  formatTimestamp,
  getOrderItemsForOrder,
  persistVerifiedOrder,
  requestOrderCancellation,
  signOutUser,
  subscribeCustomerOrders,
  subscribeCustomerReservations,
  subscribePublicOrderTracking,
  subscribeReservationLocksForDate,
  updateReservationStatusAndReleaseLocks,
} from "../services/firestoreService";
import type {
  AuthSession,
  CartItem,
  CustomerPage,
  CustomizationGroup,
  MenuCategory,
  MenuItem,
  OrderItemRecord,
  OrderMode,
  OrderRecord,
  OrderTrackingPublic,
  PaymentMethod,
  Portal,
  ReservationRecord,
  RestaurantSettings,
} from "../types";

export function CustomerPortal({
  switchPortal,
  session,
  categories,
  menuItems,
  customizations,
  settings,
  catalogFromFirestore,
}: {
  switchPortal: (p: Portal) => void;
  session: AuthSession | null;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  customizations: CustomizationGroup[];
  settings: RestaurantSettings;
  catalogFromFirestore: boolean;
}) {
  const activeCategories = categories.length > 0 ? categories.filter((c) => c.active) : SAMPLE_CATEGORIES;
  const activeDishes = menuItems.length > 0 ? menuItems : SAMPLE_MENU_ITEMS;
  const activeCustomizations =
    customizations.length > 0 ? customizations.filter((c) => c.active) : SAMPLE_CUSTOMIZATIONS;

  const [page, setPage] = useState<CustomerPage>("home");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");
  const [curationFilter, setCurationFilter] = useState<"all" | "popular" | "under200">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "name-asc">("recommended");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderNote, setOrderNote] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [latestOrder, setLatestOrder] = useState<PrepareOrderResponse | null>(null);
  const [trackingRef, setTrackingRef] = useState("");

  const [myOrders, setMyOrders] = useState<OrderRecord[]>([]);
  const [myReservations, setMyReservations] = useState<ReservationRecord[]>([]);

  useEffect(() => {
    if (!session?.uid) {
      setMyOrders([]);
      setMyReservations([]);
      return;
    }
    const unsubOrders = subscribeCustomerOrders(session.uid, setMyOrders);
    const unsubRes = subscribeCustomerReservations(session.uid, setMyReservations);
    return () => {
      unsubOrders();
      unsubRes();
    };
  }, [session?.uid]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const go = (p: CustomerPage) => {
    setPage(p);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const browseCategory = (catName: string) => {
    setCategory(catName);
    go("menu");
  };

  const addToCart = (
    dish: MenuItem,
    opts: { qty: number; spiceLevel: string; addons: string[]; note: string },
    replaceCartKey?: string,
  ) => {
    if (!dish.isAvailable) {
      showToast(`${dish.name} is currently unavailable`);
      return;
    }
    const addonsGroup = activeCustomizations.find((g) => g.multiSelect);
    const addonDelta = opts.addons.reduce((acc, label) => {
      const opt = addonsGroup?.options.find((o) => o.label === label);
      return acc + (opt ? opt.priceDelta : 0);
    }, 0);
    const unitPrice = dish.price + addonDelta;
    const cartKey = `${dish.id}__${opts.spiceLevel}__${opts.addons.slice().sort().join(",")}`;

    setCart((prev) => {
      const filtered = replaceCartKey ? prev.filter((i) => i.cartKey !== replaceCartKey) : prev;
      const existing = filtered.find((i) => i.cartKey === cartKey);
      if (existing) {
        return filtered.map((i) =>
          i.cartKey === cartKey
            ? { ...i, qty: Math.min(50, i.qty + opts.qty), note: opts.note || i.note }
            : i,
        );
      }
      return [
        ...filtered,
        {
          cartKey,
          menuItemId: dish.id,
          name: dish.name,
          categoryName: dish.categoryName,
          basePrice: dish.price,
          unitPrice,
          qty: opts.qty,
          isVeg: dish.isVeg,
          imageUrl: dish.imageUrl,
          imagePosition: dish.imagePosition,
          spiceLevel: opts.spiceLevel,
          addons: opts.addons,
          note: opts.note,
        },
      ];
    });

    setSelectedDish(null);
    setEditingCartItem(null);
    showToast(replaceCartKey ? `${dish.name} updated in cart` : `${dish.name} added to your cart`);
  };

  const adjustDishQty = (dish: MenuItem, delta: number) => {
    if (delta > 0) {
      if (!dish.isAvailable) {
        showToast(`${dish.name} is currently unavailable`);
        return;
      }
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.menuItemId === dish.id);
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, qty: Math.min(50, item.qty + 1) } : item,
          );
        }
        return [
          ...prev,
          {
            cartKey: `${dish.id}__Medium__`,
            menuItemId: dish.id,
            name: dish.name,
            categoryName: dish.categoryName,
            basePrice: dish.price,
            unitPrice: dish.price,
            qty: 1,
            isVeg: dish.isVeg,
            imageUrl: dish.imageUrl,
            imagePosition: dish.imagePosition,
            spiceLevel: "Medium",
            addons: [],
            note: "",
          },
        ];
      });
      return;
    }

    setCart((prev) => {
      const idx = [...prev].reverse().findIndex((i) => i.menuItemId === dish.id);
      if (idx === -1) return prev;
      const targetIdx = prev.length - 1 - idx;
      const target = prev[targetIdx];
      if (target.qty <= 1) {
        return prev.filter((_, i) => i !== targetIdx);
      }
      return prev.map((item, i) => (i === targetIdx ? { ...item, qty: item.qty - 1 } : item));
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const charges = settings.applicableChargesConfigured
    ? Number(((subtotal * (settings.applicableChargesRate || 0)) / 100).toFixed(2))
    : 0;
  const cartTotal = Number((subtotal + charges).toFixed(2));
  const totalCartItems = cart.reduce((s, i) => s + i.qty, 0);

  const filtered = activeDishes
    .filter((d) => {
      if (category !== "All" && d.categoryName.toLowerCase() !== category.toLowerCase()) return false;
      if (dietFilter === "veg" && !d.isVeg) return false;
      if (dietFilter === "nonveg" && d.isVeg) return false;
      if (curationFilter === "popular" && !d.isPopular) return false;
      if (curationFilter === "under200" && d.price > 200) return false;
      if (
        search.trim() &&
        !d.name.toLowerCase().includes(search.toLowerCase()) &&
        !d.description.toLowerCase().includes(search.toLowerCase()) &&
        !d.categoryName.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .slice()
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (a.isAvailable !== b.isAvailable) return a.isAvailable ? -1 : 1;
      if (Boolean(a.isPopular) !== Boolean(b.isPopular)) return a.isPopular ? -1 : 1;
      return 0;
    });

  const signatureDishes = activeDishes.filter((d) => d.isAvailable && d.isPopular).slice(0, 4);
  const hasActiveFilters =
    category !== "All" ||
    dietFilter !== "all" ||
    curationFilter !== "all" ||
    search.trim().length > 0 ||
    sortBy !== "recommended";

  return (
    <div className="customer-app">
      <header className="customer-header">
        <button className="logo-button" onClick={() => go("home")} aria-label="DineEase Home">
          <Logo />
        </button>
        <nav className={mobileNav ? "open" : ""}>
          {(
            [
              ["home", "Home"],
              ["menu", "Menu"],
              ["reservations", "Reservations"],
              ["tracking", "Track Order"],
              ["orders", "My Orders"],
            ] as [CustomerPage, string][]
          ).map(([id, label]) => (
            <button key={id} className={page === id ? "active" : ""} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          {session ? (
            <button className="icon-btn account-btn" onClick={() => go("orders")}>
              <Icon name="user" />
              <span>{session.displayName.split(" ")[0]}</span>
            </button>
          ) : (
            <button className="icon-btn account-btn" onClick={() => setAuthModalOpen(true)}>
              <Icon name="user" />
              <span>Sign in</span>
            </button>
          )}
          <button className="cart-btn" onClick={() => go("cart")} aria-label="View cart">
            <Icon name="cart" />
            <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </button>
          <button
            className="mobile-menu"
            onClick={() => setMobileNav(!mobileNav)}
            aria-label="Toggle navigation"
          >
            <Icon name={mobileNav ? "close" : "menu"} />
          </button>
        </div>
      </header>

      {page === "home" && (
        <CustomerHome
          dishes={activeDishes}
          settings={settings}
          go={go}
          browseCategory={browseCategory}
          onSelectDish={(d) => setSelectedDish(d)}
        />
      )}

      {page === "menu" && (
        <main className="page-shell">
          <div className="page-title-row">
            <div>
              <p className="eyebrow">OUR MENU · {activeDishes.length} DISHES</p>
              <h1>Made for every craving.</h1>
              <p>
                Indian comfort, tandoor grills, Indo-Chinese classics and Continental favourites—made fresh to order.
                {!catalogFromFirestore && " (Showing starter catalogue preview)"}
              </p>
            </div>
            <div className="menu-controls">
              <div className="diet-segmented" role="group" aria-label="Dietary filter">
                {(
                  [
                    ["all", "All"],
                    ["veg", "Veg"],
                    ["nonveg", "Non-Veg"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={dietFilter === val ? "active" : ""}
                    onClick={() => setDietFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="search">
                <Icon name="search" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search dishes, curries, noodles..."
                />
                {search && (
                  <button
                    type="button"
                    className="search-clear"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                  >
                    <Icon name="close" size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {!hasActiveFilters && signatureDishes.length > 0 && (
            <section className="chef-signatures" aria-label="Chef signatures">
              <div className="chef-signatures-head">
                <div>
                  <p className="eyebrow">CHEF&apos;S SIGNATURES</p>
                  <h2>Today&apos;s guest favourites</h2>
                </div>
                <span className="chef-signatures-meta tabular-nums">
                  {signatureDishes.length} popular picks
                </span>
              </div>
              <div className="signature-strip">
                {signatureDishes.map((dish) => {
                  const inCartQty = cart
                    .filter((i) => i.menuItemId === dish.id)
                    .reduce((s, i) => s + i.qty, 0);
                  return (
                    <article key={dish.id} className="signature-tile">
                      <button
                        type="button"
                        className="signature-photo-btn"
                        onClick={() => setSelectedDish(dish)}
                      >
                        <DishPhoto
                          imageUrl={dish.imageUrl}
                          imagePosition={dish.imagePosition}
                          alt={dish.name}
                        />
                      </button>
                      <div className="signature-tile-body">
                        <div className="signature-tile-meta">
                          <span>{dish.categoryName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.isVeg ? "Veg" : "Non-Veg"}</span>
                        </div>
                        <button
                          type="button"
                          className="signature-title-btn"
                          onClick={() => setSelectedDish(dish)}
                        >
                          {dish.name}
                        </button>
                        <footer>
                          <b className="tabular-nums">₹{dish.price}</b>
                          {inCartQty > 0 ? (
                            <div className="inline-stepper">
                              <button
                                type="button"
                                aria-label={`Remove one ${dish.name}`}
                                onClick={() => adjustDishQty(dish, -1)}
                              >
                                <Icon name="minus" size={13} />
                              </button>
                              <span className="tabular-nums">{inCartQty}</span>
                              <button
                                type="button"
                                aria-label={`Add one more ${dish.name}`}
                                onClick={() => adjustDishQty(dish, 1)}
                              >
                                <Icon name="plus" size={13} />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="quick-add-btn"
                              onClick={() =>
                                addToCart(dish, { qty: 1, spiceLevel: "Medium", addons: [], note: "" })
                              }
                            >
                              <Icon name="plus" size={14} /> Add
                            </button>
                          )}
                        </footer>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <div className="category-tabs">
            <button
              className={category === "All" ? "active" : ""}
              onClick={() => setCategory("All")}
            >
              All <span className="tab-count tabular-nums">{activeDishes.length}</span>
            </button>
            {activeCategories.map((c) => {
              const count = activeDishes.filter(
                (d) => d.categoryName.toLowerCase() === c.name.toLowerCase(),
              ).length;
              return (
                <button
                  key={c.id}
                  className={category === c.name ? "active" : ""}
                  onClick={() => setCategory(c.name)}
                >
                  {c.name} <span className="tab-count tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="menu-discovery-bar">
            <div className="curation-buttons" role="group" aria-label="Quick curations">
              {(
                [
                  ["all", "All Dishes"],
                  ["popular", "Chef's Picks"],
                  ["under200", "Under ₹200"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={curationFilter === val ? "active" : ""}
                  onClick={() => setCurationFilter(val)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="menu-discovery-right">
              <span className="menu-count-text tabular-nums">
                Showing {filtered.length} of {activeDishes.length} dishes
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={() => {
                    setCategory("All");
                    setDietFilter("all");
                    setCurationFilter("all");
                    setSearch("");
                    setSortBy("recommended");
                  }}
                >
                  Reset filters
                </button>
              )}
              <select
                aria-label="Sort menu items"
                className="menu-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="menu-grid">
            {filtered.map((d) => {
              const qtyInCart = cart
                .filter((i) => i.menuItemId === d.id)
                .reduce((s, i) => s + i.qty, 0);
              return (
                <FoodCard
                  key={d.id}
                  dish={d}
                  qtyInCart={qtyInCart}
                  onDetails={() => setSelectedDish(d)}
                  onAdjustQty={(delta) => adjustDishQty(d, delta)}
                  onAdd={() =>
                    addToCart(d, { qty: 1, spiceLevel: "Medium", addons: [], note: "" })
                  }
                />
              );
            })}
          </div>
          {!filtered.length && (
            <EmptyState
              title="No dishes found"
              text="Try another search or reset your dietary and category filters."
              cta="Reset all filters"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setDietFilter("all");
                setCurationFilter("all");
                setSortBy("recommended");
              }}
            />
          )}

          {totalCartItems > 0 && (
            <div className="menu-mini-cart-bar" role="region" aria-label="Cart summary">
              <div>
                <strong className="tabular-nums">
                  {totalCartItems} {totalCartItems === 1 ? "item" : "items"} in cart
                </strong>
                <span className="tabular-nums">Subtotal ₹{subtotal}</span>
              </div>
              <Button onClick={() => go("cart")}>
                Review cart <Icon name="arrow" size={16} />
              </Button>
            </div>
          )}
        </main>
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          subtotal={subtotal}
          charges={charges}
          total={cartTotal}
          settings={settings}
          dishes={activeDishes}
          orderNote={orderNote}
          setOrderNote={setOrderNote}
          setCart={setCart}
          onEditItem={(item) => {
            const found = activeDishes.find((d) => d.id === item.menuItemId);
            if (found) {
              setEditingCartItem(item);
              setSelectedDish(found);
            }
          }}
          go={go}
        />
      )}

      {page === "checkout" && (
        <Checkout
          cart={cart}
          subtotal={subtotal}
          charges={charges}
          total={cartTotal}
          orderNote={orderNote}
          settings={settings}
          session={session}
          go={go}
          onOrderSuccess={(prepared) => {
            setLatestOrder(prepared);
            setTrackingRef(prepared.orderRef);
            setCart([]);
            setOrderNote("");
            go("confirmation");
          }}
        />
      )}

      {page === "confirmation" && (
        <Confirmation order={latestOrder} go={go} />
      )}

      {page === "tracking" && (
        <Tracking
          initialRef={trackingRef || latestOrder?.orderRef || myOrders[0]?.orderRef || ""}
          myOrders={myOrders}
          session={session}
          onOpenAuth={() => setAuthModalOpen(true)}
          go={go}
        />
      )}

      {page === "reservations" && (
        <Reservation session={session} settings={settings} showToast={showToast} />
      )}

      {page === "orders" && (
        <MyAccount
          session={session}
          orders={myOrders}
          reservations={myReservations}
          onOpenAuth={() => setAuthModalOpen(true)}
          onTrackOrder={(ref) => {
            setTrackingRef(ref);
            go("tracking");
          }}
          showToast={showToast}
          go={go}
        />
      )}

      {selectedDish && (
        <ItemModal
          dish={selectedDish}
          allDishes={activeDishes}
          customizations={activeCustomizations}
          initialCartItem={editingCartItem}
          close={() => {
            setSelectedDish(null);
            setEditingCartItem(null);
          }}
          add={(opts) => addToCart(selectedDish, opts, editingCartItem?.cartKey)}
          onQuickAddPairing={(pairingDish) =>
            addToCart(pairingDish, { qty: 1, spiceLevel: "Medium", addons: [], note: "" })
          }
        />
      )}

      {authModalOpen && (
        <CustomerAuthModal
          close={() => setAuthModalOpen(false)}
          onSuccess={() => showToast("Signed in to your DineEase account")}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          <span>
            <Icon name="check" />
          </span>
          {toast}
        </div>
      )}

      <CustomerFooter go={go} settings={settings} switchPortal={switchPortal} />
    </div>
  );
}

function CustomerHome({
  dishes,
  settings,
  go,
  browseCategory,
  onSelectDish,
}: {
  dishes: MenuItem[];
  settings: RestaurantSettings;
  go: (p: CustomerPage) => void;
  browseCategory: (c: string) => void;
  onSelectDish: (d: MenuItem) => void;
}) {
  const popularAvailable = dishes.filter((d) => d.isAvailable && d.isPopular);
  const featured = (popularAvailable.length >= 3 ? popularAvailable : dishes.filter((d) => d.isAvailable)).slice(0, 3);
  const heroDish = dishes.find((d) => d.isPopular && d.isAvailable) || dishes[0];

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="restaurant-tag">
            <span></span> {settings.restaurantName.toUpperCase()} · {settings.city.toUpperCase()}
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
              <Icon name="calendar" /> Free 90-min reservations
            </span>
          </div>
        </div>
        <div className="hero-image">
          <img src="/assets/dineease-hero.png" alt="A premium spread of Indian dishes" />
          {heroDish && (
            <div className="hero-card" onClick={() => onSelectDish(heroDish)} style={{ cursor: "pointer" }}>
              <span className={heroDish.isVeg ? "dish-icon" : "dish-icon nonveg"}>
                {heroDish.isVeg ? "V" : "NV"}
              </span>
              <div>
                <strong>Guest favourite</strong>
                <p>{heroDish.name}</p>
              </div>
              <b>₹{heroDish.price}</b>
            </div>
          )}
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
          {featured.map((d, i) => (
            <article className="featured-card" key={d.id}>
              <div className="food-image" style={formatDishImageStyle(d.imageUrl, d.imagePosition)}>
                {(i === 0 || d.isPopular) && <Badge tone="accent">Bestseller</Badge>}
              </div>
              <div>
                <span className={d.isVeg ? "veg-dot" : "veg-dot nonveg"}></span>
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <footer>
                  <b>₹{d.price}</b>
                  <button onClick={() => onSelectDish(d)}>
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
          {[
            { label: "Indian classics", cat: "Indian" },
            { label: "Indo-Chinese", cat: "Chinese" },
            { label: "Continental", cat: "Continental" },
            { label: "Sweet endings", cat: "Desserts" },
          ].map((c, i) => (
            <button key={c.label} onClick={() => browseCategory(c.cat)}>
              <span>0{i + 1}</span>
              <strong>{c.label}</strong>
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
          <p>Reserve for 90 minutes in a few steps, with no advance payment required.</p>
        </article>
        <aside>
          <p className="eyebrow">PLAN YOUR VISIT</p>
          <h3>{settings.restaurantName}</h3>
          <p>{settings.address || `${settings.city}, ${settings.state}`}</p>
          <div>
            <Icon name="clock" />
            <span>
              <b>Opening hours</b>
              <small>
                {settings.openingHoursConfigured && settings.openingHours
                  ? settings.openingHours
                  : "Pending final configuration by restaurant"}
              </small>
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

function DishPhoto({
  imageUrl,
  imagePosition,
  alt,
}: {
  imageUrl?: string;
  imagePosition?: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);
  const safeUrl =
    imageUrl &&
    (imageUrl.startsWith("/assets/") ||
      imageUrl.startsWith("https://") ||
      imageUrl.startsWith("data:image/"))
      ? imageUrl
      : "/assets/dineease-hero.png";

  if (failed) {
    return (
      <div className="dish-photo-fallback" aria-label={alt}>
        <Icon name="leaf" size={26} />
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={safeUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition: imagePosition || "center center" }}
      loading="lazy"
    />
  );
}

function FoodCard({
  dish,
  qtyInCart,
  onDetails,
  onAdjustQty,
  onAdd,
}: {
  dish: MenuItem;
  qtyInCart: number;
  onDetails: () => void;
  onAdjustQty: (delta: number) => void;
  onAdd: () => void;
}) {
  const prepMins = CATEGORY_PREP_MINUTES[dish.categoryName] ?? 18;
  return (
    <article className={`food-card ${!dish.isAvailable ? "unavailable" : ""}`}>
      <button
        type="button"
        className="food-card-image"
        onClick={onDetails}
        aria-label={`View details for ${dish.name}`}
      >
        <DishPhoto
          imageUrl={dish.imageUrl}
          imagePosition={dish.imagePosition}
          alt={dish.name}
        />
        <span
          className={dish.isVeg ? "veg-dot" : "veg-dot nonveg"}
          title={dish.isVeg ? "Vegetarian" : "Non-Vegetarian"}
        ></span>
        {dish.isPopular && <Badge tone="accent">Popular</Badge>}
        {!dish.isAvailable && <div className="sold-out">Currently unavailable</div>}
      </button>
      <div className="food-card-body">
        <div>
          <p className="food-meta-line">
            <span>{dish.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>~{prepMins} min</span>
          </p>
          <button type="button" className="food-title-btn" onClick={onDetails}>
            <h3>{dish.name}</h3>
          </button>
          <p>{dish.description}</p>
        </div>
        <footer>
          <div className="food-price-group">
            <b className="tabular-nums">₹{dish.price}</b>
            {dish.isAvailable && (
              <button type="button" className="customize-link" onClick={onDetails}>
                Customize
              </button>
            )}
          </div>
          {!dish.isAvailable ? (
            <button type="button" disabled>
              Unavailable
            </button>
          ) : qtyInCart > 0 ? (
            <div className="inline-stepper" aria-label={`Quantity in cart for ${dish.name}`}>
              <button
                type="button"
                aria-label={`Decrease quantity of ${dish.name}`}
                onClick={() => onAdjustQty(-1)}
              >
                <Icon name="minus" size={14} />
              </button>
              <span className="tabular-nums">{qtyInCart}</span>
              <button
                type="button"
                aria-label={`Increase quantity of ${dish.name}`}
                onClick={() => onAdjustQty(1)}
              >
                <Icon name="plus" size={14} />
              </button>
            </div>
          ) : (
            <button type="button" onClick={onAdd}>
              <Icon name="plus" size={17} /> Add
            </button>
          )}
        </footer>
      </div>
    </article>
  );
}

function ItemModal({
  dish,
  allDishes,
  customizations,
  initialCartItem,
  close,
  add,
  onQuickAddPairing,
}: {
  dish: MenuItem;
  allDishes: MenuItem[];
  customizations: CustomizationGroup[];
  initialCartItem: CartItem | null;
  close: () => void;
  add: (opts: { qty: number; spiceLevel: string; addons: string[]; note: string }) => void;
  onQuickAddPairing: (pairingDish: MenuItem) => void;
}) {
  const [qty, setQty] = useState(initialCartItem?.qty || 1);
  const [spiceLevel, setSpiceLevel] = useState(initialCartItem?.spiceLevel || "Medium");
  const [addons, setAddons] = useState<string[]>(initialCartItem?.addons || []);
  const [note, setNote] = useState(initialCartItem?.note || "");
  const [addedPairings, setAddedPairings] = useState<string[]>([]);

  const spiceGroup = customizations.find((g) => !g.multiSelect);
  const addonGroup = customizations.find((g) => g.multiSelect);
  const prepMins = CATEGORY_PREP_MINUTES[dish.categoryName] ?? 18;

  const pairingIds = CATEGORY_PAIRINGS[dish.categoryName] || ["dish_28", "dish_12"];
  const pairings = pairingIds
    .map((id) => allDishes.find((d) => d.id === id && d.id !== dish.id && d.isAvailable))
    .filter((d): d is MenuItem => Boolean(d));

  const addonTotal = addons.reduce((acc, label) => {
    const found = addonGroup?.options.find((o) => o.label === label);
    return acc + (found ? found.priceDelta : 0);
  }, 0);

  const toggleAddon = (label: string) => {
    setAddons((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    );
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="item-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={close} aria-label="Close dish modal">
          <Icon name="close" />
        </button>
        <div className="item-modal-image">
          <DishPhoto
            imageUrl={dish.imageUrl}
            imagePosition={dish.imagePosition}
            alt={dish.name}
          />
        </div>
        <div className="item-modal-content">
          <div className="item-modal-eyebrow">
            <span className={dish.isVeg ? "veg-dot" : "veg-dot nonveg"}></span>
            <span>{dish.isVeg ? "Vegetarian" : "Non-Vegetarian"}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>~{prepMins} min prep</span>
          </div>
          <h2>{dish.name}</h2>
          <p>{dish.description}</p>

          {spiceGroup && (
            <div className="option-block">
              <div>
                <strong>{spiceGroup.name}</strong>
                <span>{spiceGroup.required ? "Required" : "Optional"}</span>
              </div>
              {spiceGroup.options.map((opt) => (
                <label key={opt.label}>
                  <input
                    type="radio"
                    name="spice"
                    checked={spiceLevel === opt.label}
                    onChange={() => setSpiceLevel(opt.label)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          )}

          {addonGroup && (
            <div className="option-block" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
              <div>
                <strong>{addonGroup.name}</strong>
                <span>Optional</span>
              </div>
              {addonGroup.options.map((opt) => (
                <label key={opt.label}>
                  <input
                    type="checkbox"
                    checked={addons.includes(opt.label)}
                    onChange={() => toggleAddon(opt.label)}
                  />
                  <span>
                    {opt.label} {opt.priceDelta > 0 ? `(+₹${opt.priceDelta})` : ""}
                  </span>
                </label>
              ))}
            </div>
          )}

          <label className="instruction">
            <strong>Special instructions</strong>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a note for the kitchen (optional)"
              maxLength={240}
            />
          </label>

          {pairings.length > 0 && (
            <div className="pairing-box">
              <strong>Pairs well with</strong>
              <div className="pairing-list">
                {pairings.map((p) => {
                  const done = addedPairings.includes(p.id);
                  return (
                    <div key={p.id} className="pairing-row">
                      <div className="pairing-thumb">
                        <DishPhoto
                          imageUrl={p.imageUrl}
                          imagePosition={p.imagePosition}
                          alt={p.name}
                        />
                      </div>
                      <div>
                        <b>{p.name}</b>
                        <small className="tabular-nums">₹{p.price}</small>
                      </div>
                      <button
                        type="button"
                        disabled={done}
                        onClick={() => {
                          onQuickAddPairing(p);
                          setAddedPairings((prev) => [...prev, p.id]);
                        }}
                      >
                        {done ? "Added" : "+ Add"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="modal-action">
            <div className="quantity">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Decrease quantity"
              >
                <Icon name="minus" size={16} />
              </button>
              <b className="tabular-nums">{qty}</b>
              <button
                type="button"
                onClick={() => setQty(Math.min(50, qty + 1))}
                aria-label="Increase quantity"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
            <Button
              disabled={!dish.isAvailable}
              onClick={() => add({ qty, spiceLevel, addons, note })}
            >
              {!dish.isAvailable
                ? "Currently unavailable"
                : `${initialCartItem ? "Update cart" : "Add to cart"} · ₹${(dish.price + addonTotal) * qty}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart({
  cart,
  subtotal,
  charges,
  total,
  settings,
  dishes,
  orderNote,
  setOrderNote,
  setCart,
  onEditItem,
  go,
}: {
  cart: CartItem[];
  subtotal: number;
  charges: number;
  total: number;
  settings: RestaurantSettings;
  dishes: MenuItem[];
  orderNote: string;
  setOrderNote: (v: string) => void;
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onEditItem: (item: CartItem) => void;
  go: (p: CustomerPage) => void;
}) {
  const unavailableInCart = cart.filter((item) => {
    const live = dishes.find((d) => d.id === item.menuItemId);
    return !live || !live.isAvailable;
  });

  const updateQty = (cartKey: string, amount: number) =>
    setCart((prev) =>
      prev.map((i) =>
        i.cartKey === cartKey ? { ...i, qty: Math.min(50, Math.max(1, i.qty + amount)) } : i,
      ),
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
            {unavailableInCart.length > 0 && (
              <div className="auth-error-box" style={{ margin: "16px 24px 0" }}>
                One or more items in your cart are no longer available. Please remove them before
                checking out.
              </div>
            )}
            {cart.map((i) => {
              const live = dishes.find((d) => d.id === i.menuItemId);
              const isUnavailable = !live || !live.isAvailable;
              return (
                <div className="cart-item" key={i.cartKey}>
                  <div
                    className="cart-thumb"
                    style={formatDishImageStyle(i.imageUrl, i.imagePosition)}
                  ></div>
                  <div className="cart-item-info">
                    <span className={i.isVeg ? "veg-dot" : "veg-dot nonveg"}></span>
                    <h3>
                      {i.name} {isUnavailable && <Badge tone="warning">Unavailable</Badge>}
                    </h3>
                    <p>
                      {i.spiceLevel} spice
                      {i.addons.length > 0 ? ` · ${i.addons.join(", ")}` : ""} ·{" "}
                      <button type="button" onClick={() => onEditItem(i)}>
                        Edit customization
                      </button>
                    </p>
                    <button
                      type="button"
                      className="remove"
                      onClick={() =>
                        setCart((prev) => prev.filter((x) => x.cartKey !== i.cartKey))
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-end">
                    <b>₹{i.unitPrice * i.qty}</b>
                    <div className="quantity small">
                      <button type="button" onClick={() => updateQty(i.cartKey, -1)}>
                        <Icon name="minus" size={14} />
                      </button>
                      <span>{i.qty}</span>
                      <button type="button" onClick={() => updateQty(i.cartKey, 1)}>
                        <Icon name="plus" size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            <label className="order-note">
              <Icon name="order" />
              <input
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Add instructions for the whole order"
                maxLength={300}
              />
            </label>
          </section>
          <OrderSummary
            subtotal={subtotal}
            charges={charges}
            total={total}
            settings={settings}
            disabled={unavailableInCart.length > 0}
            action={() => go("checkout")}
          />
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

function OrderSummary({
  subtotal,
  charges,
  total,
  settings,
  disabled,
  action,
}: {
  subtotal: number;
  charges: number;
  total: number;
  settings: RestaurantSettings;
  disabled?: boolean;
  action: () => void;
}) {
  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <div>
        <span>Subtotal</span>
        <b>₹{subtotal}</b>
      </div>
      <div>
        <span>Applicable charges</span>
        {settings.applicableChargesConfigured ? (
          <b>₹{charges}</b>
        ) : (
          <small>None configured</small>
        )}
      </div>
      <div className="summary-total">
        <span>Total</span>
        <b>₹{total}</b>
      </div>
      <Button disabled={disabled} onClick={action}>
        Proceed to checkout <Icon name="arrow" />
      </Button>
      <p>
        <Icon name="check" size={14} /> Final totals are verified on the server
      </p>
    </aside>
  );
}

function Checkout({
  cart,
  subtotal,
  charges,
  total,
  orderNote,
  settings,
  session,
  go,
  onOrderSuccess,
}: {
  cart: CartItem[];
  subtotal: number;
  charges: number;
  total: number;
  orderNote: string;
  settings: RestaurantSettings;
  session: AuthSession | null;
  go: (p: CustomerPage) => void;
  onOrderSuccess: (prepared: PrepareOrderResponse) => void;
}) {
  const [customerName, setCustomerName] = useState(
    session?.customerProfile?.fullName || session?.displayName || "",
  );
  const [customerPhone, setCustomerPhone] = useState(session?.customerProfile?.phone || "");
  const [customerEmail, setCustomerEmail] = useState(session?.email || "");
  const [mode, setMode] = useState<OrderMode>("Takeaway");
  const [tableNumber, setTableNumber] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("UPI");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [idempotencyKey] = useState(() => `idem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`);

  if (cart.length === 0) {
    return (
      <main className="page-shell narrow">
        <EmptyState
          title="No items in checkout"
          text="Add dishes to your cart before proceeding to checkout."
          onClick={() => go("menu")}
        />
      </main>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const prepared = await prepareOrderOnServer({
        idempotencyKey,
        customerName,
        customerPhone,
        customerEmail,
        mode,
        tableNumber,
        paymentMethod: payment,
        orderNote,
        items: cart.map((c) => ({
          menuItemId: c.menuItemId,
          qty: c.qty,
          spiceLevel: c.spiceLevel,
          addons: c.addons,
          note: c.note,
        })),
      });

      await persistVerifiedOrder(prepared, prepared.verifiedItems);
      onOrderSuccess(prepared);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to place order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-shell narrow">
      <div className="breadcrumbs">
        Cart <span>/</span> Checkout
      </div>
      <div className="page-heading">
        <p className="eyebrow">{session ? "CHECKOUT" : "GUEST CHECKOUT"}</p>
        <h1>Almost there.</h1>
        <p>
          {session
            ? `Signed in as ${session.displayName}.`
            : "No account needed. We’ll use these details only for your order."}
        </p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={(e) => void handleSubmit(e)}>
          {error && (
            <div className="auth-error-box" style={{ marginTop: 20 }}>
              {error}
            </div>
          )}
          <section className="form-section">
            <div className="number">1</div>
            <div>
              <h2>Contact details</h2>
              <p>We’ll use this mobile number for order status updates.</p>
              <div className="field-grid">
                <label>
                  Full name
                  <input
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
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
                <label className="full">
                  Email address <small>Optional</small>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="ananya@example.com"
                  />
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
                  className={mode === "Takeaway" ? "selected" : ""}
                  onClick={() => setMode("Takeaway")}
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
                  className={mode === "Dine-in" ? "selected" : ""}
                  onClick={() => setMode("Dine-in")}
                >
                  <span>
                    <Icon name="users" />
                  </span>
                  <b>Dine-in</b>
                  <small>
                    {settings.dineInMethod === "pending_configuration"
                      ? "Workflow pending configuration"
                      : settings.dineInMethod === "pre_order"
                        ? "Pre-order before arrival"
                        : "Table QR ordering"}
                  </small>
                  <i>
                    <Icon name="check" size={14} />
                  </i>
                </button>
              </div>
              {mode === "Dine-in" && (
                <div className="field-grid" style={{ marginTop: 12 }}>
                  <label className="full">
                    Table number or arrival note <small>Optional</small>
                    <input
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="e.g. T-08 or arriving at 8:00 PM"
                    />
                  </label>
                </div>
              )}
              <div className="info-note">
                Home delivery is excluded from this initial release. Dine-in ordering method (
                {settings.dineInMethod === "pending_configuration"
                  ? "pre-order vs table QR pending final business decision"
                  : settings.dineInMethod}
                ) remains configurable in Administration.
              </div>
            </div>
          </section>

          <section className="form-section">
            <div className="number">3</div>
            <div>
              <h2>Payment method (Test Mode)</h2>
              <p>
                Payment simulation is active. No real financial transaction or card collection is
                performed.
              </p>
              <div className="payment-list">
                {(["UPI", "Debit / Credit Card", "Cash at Restaurant"] as PaymentMethod[]).map(
                  (x) => (
                    <label key={x} className={payment === x ? "selected" : ""}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={payment === x}
                        onChange={() => setPayment(x)}
                      />
                      <b>{x}</b>
                      <span>
                        {x === "UPI"
                          ? "Simulated UPI authorization (Test Mode)"
                          : x === "Debit / Credit Card"
                            ? "Simulated card authorization — no real card details collected"
                            : "Pay when you collect at the restaurant"}
                      </span>
                    </label>
                  ),
                )}
              </div>
            </div>
          </section>

          <Button type="submit" className="place-order" disabled={submitting}>
            {submitting ? "Verifying & placing order..." : `Place order · ₹${total}`}
          </Button>
        </form>

        <aside className="order-summary checkout-summary">
          <h2>
            Your order <span>{cart.reduce((s, i) => s + i.qty, 0)} items</span>
          </h2>
          {cart.map((i) => (
            <div className="mini-item" key={i.cartKey}>
              <span>{i.qty}×</span>
              <p>{i.name}</p>
              <b>₹{i.unitPrice * i.qty}</b>
            </div>
          ))}
          {charges > 0 && (
            <div className="mini-item">
              <span></span>
              <p>Configured charges</p>
              <b>₹{charges}</b>
            </div>
          )}
          <div className="summary-total">
            <span>Total (Subtotal ₹{subtotal})</span>
            <b>₹{total}</b>
          </div>
          <button type="button" onClick={() => go("cart")}>
            Edit cart
          </button>
        </aside>
      </div>
    </main>
  );
}

function Confirmation({
  order,
  go,
}: {
  order: PrepareOrderResponse | null;
  go: (p: CustomerPage) => void;
}) {
  if (!order) {
    return (
      <main className="page-shell narrow">
        <EmptyState
          title="No recent order"
          text="Place an order from the menu or track an existing order reference."
          onClick={() => go("menu")}
        />
      </main>
    );
  }

  return (
    <main className="success-page">
      <div className="success-icon">
        <Icon name="check" size={34} />
      </div>
      <p className="eyebrow">ORDER RECEIVED</p>
      <h1>Thank you, {order.customerName.split(" ")[0]}.</h1>
      <p>
        Your order has been placed and is waiting for manual confirmation from The Urban Tadka
        staff before kitchen preparation begins.
      </p>
      <div className="reference-card">
        <div>
          <span>Order reference</span>
          <strong>#{order.orderRef}</strong>
        </div>
        <Badge tone="warning">Placed · Awaiting staff confirmation</Badge>
        <hr />
        <div>
          <span>Order mode</span>
          <b>{order.mode}</b>
        </div>
        <div>
          <span>Estimated preparation</span>
          <b>~{order.estimatedPrepMinutes} min (after confirmation)</b>
        </div>
        <div>
          <span>Payment (Test Mode)</span>
          <b>
            {order.paymentMethod} · {order.paymentStatus}
          </b>
        </div>
        <div>
          <span>Test reference</span>
          <b>{order.paymentReference}</b>
        </div>
        <div>
          <span>Server-verified total</span>
          <b>₹{order.total}</b>
        </div>
      </div>
      <div className="success-actions">
        <Button onClick={() => go("tracking")}>Track live order status</Button>
        <Button variant="outline" onClick={() => go("menu")}>
          Back to menu
        </Button>
      </div>
      <small>
        Simulated payment test mode only. Preparation estimates are confirmed by restaurant staff.
      </small>
    </main>
  );
}

function Tracking({
  initialRef,
  myOrders,
  session,
  onOpenAuth,
  go,
}: {
  initialRef: string;
  myOrders: OrderRecord[];
  session: AuthSession | null;
  onOpenAuth: () => void;
  go: (p: CustomerPage) => void;
}) {
  const steps = ["Placed", "Confirmed", "Preparing", "Ready for Pickup", "Completed"] as const;
  const [lookupInput, setLookupInput] = useState(initialRef);
  const [activeRef, setActiveRef] = useState(initialRef);
  const [tracking, setTracking] = useState<OrderTrackingPublic | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItemRecord[]>([]);
  const [cancelModal, setCancelModal] = useState(false);
  const [reason, setReason] = useState("Ordered by mistake");
  const [cancelBusy, setCancelBusy] = useState(false);
  const [cancelError, setCancelError] = useState("");

  useEffect(() => {
    if (!activeRef) {
      setTracking(null);
      return;
    }
    return subscribePublicOrderTracking(activeRef, setTracking);
  }, [activeRef]);

  const matchingFullOrder = myOrders.find(
    (o) => o.orderRef === activeRef.replace(/^#/, ""),
  );

  useEffect(() => {
    if (!matchingFullOrder || !matchingFullOrder.customerUid) {
      setOrderItems([]);
      return;
    }
    void getOrderItemsForOrder(matchingFullOrder.id, matchingFullOrder.customerUid).then(setOrderItems);
  }, [matchingFullOrder?.id, matchingFullOrder?.customerUid]);

  const stepIndex = tracking
    ? Math.max(0, steps.indexOf(tracking.status as (typeof steps)[number]))
    : 0;

  const handleCancelSubmit = async () => {
    if (!matchingFullOrder) return;
    setCancelError("");
    setCancelBusy(true);
    try {
      await requestOrderCancellation(matchingFullOrder, reason);
      setCancelModal(false);
    } catch (err) {
      setCancelError(err instanceof Error ? err.message : "Failed to submit cancellation request.");
    } finally {
      setCancelBusy(false);
    }
  };

  return (
    <main className="page-shell tracking-page">
      <div className="order-head">
        <div>
          <div className="breadcrumbs">
            My orders <span>/</span> {activeRef ? `#${activeRef.replace(/^#/, "")}` : "Lookup"}
          </div>
          <h1>Order status</h1>
          <p>
            {tracking
              ? `${tracking.mode} · ${tracking.itemCount} items · ₹${tracking.total}`
              : "Enter your order reference (e.g. DE-1048) to view live progress."}
          </p>
        </div>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            setActiveRef(lookupInput.replace(/^#/, "").trim().toUpperCase());
          }}
        >
          <Icon name="search" />
          <input
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value)}
            placeholder="Order ref e.g. DE-1048"
          />
          <button type="submit" className="text-link" style={{ fontSize: 12 }}>
            Track
          </button>
        </form>
      </div>

      {!tracking ? (
        <EmptyState
          title={activeRef ? `Order #${activeRef} not found` : "Track your order"}
          text="Enter a valid DineEase order reference above or browse our menu to place an order."
          onClick={() => go("menu")}
        />
      ) : (
        <>
          <section className="tracker-card">
            <div className="prep-time">
              <span>
                <Icon name="clock" />
              </span>
              <div>
                <small>Estimated prep time</small>
                <strong>~{tracking.estimatedPrepMinutes} mins</strong>
              </div>
              <Badge
                tone={
                  tracking.status === "Ready for Pickup" || tracking.status === "Completed"
                    ? "success"
                    : tracking.status === "Rejected" || tracking.status === "Cancelled"
                      ? "neutral"
                      : "info"
                }
              >
                {tracking.status}
              </Badge>
            </div>
            <div className="progress-track">
              {steps.map((s, i) => (
                <div
                  className={`progress-step ${
                    tracking.status === "Rejected" || tracking.status === "Cancelled"
                      ? ""
                      : i <= stepIndex
                        ? "done"
                        : ""
                  }`}
                  key={s}
                >
                  <span>{i < stepIndex ? <Icon name="check" size={15} /> : i + 1}</span>
                  <b>{s}</b>
                  <small>
                    {i === 0
                      ? formatTimestamp(tracking.createdAt)
                      : i === 1 && tracking.confirmedAt
                        ? formatTimestamp(tracking.confirmedAt)
                        : i === 2 && tracking.preparingAt
                          ? formatTimestamp(tracking.preparingAt)
                          : i === 3 && tracking.readyAt
                            ? formatTimestamp(tracking.readyAt)
                            : i === 4 && tracking.completedAt
                              ? formatTimestamp(tracking.completedAt)
                              : i === stepIndex
                                ? "Current"
                                : "—"}
                  </small>
                </div>
              ))}
            </div>
          </section>

          <div className="tracking-grid">
            <section className="detail-panel">
              <h2>Order details</h2>
              {orderItems.length > 0 ? (
                orderItems.map((it) => (
                  <div className="line-item" key={it.id}>
                    <span>{it.qty}×</span>
                    <p>
                      {it.menuItemName}
                      <small>
                        {it.spiceLevel || "Medium"}
                        {it.addons && it.addons.length > 0 ? ` · ${it.addons.join(", ")}` : ""}
                        {it.note ? ` · ${it.note}` : ""}
                      </small>
                    </p>
                    <b>₹{it.lineTotal}</b>
                  </div>
                ))
              ) : (
                <div className="line-item">
                  <span>{tracking.itemCount}×</span>
                  <p>{tracking.itemsSummary}</p>
                  <b>₹{tracking.total}</b>
                </div>
              )}
              <hr />
              <div className="total-line">
                <span>Total</span>
                <b>₹{tracking.total}</b>
              </div>
            </section>

            <section className="help-panel">
              <h2>Cancellation &amp; help</h2>
              <p>
                {tracking.status === "Placed"
                  ? "This order is awaiting staff confirmation. You can request cancellation below."
                  : "After an order is accepted by staff, cancellation requests require staff approval."}
              </p>
              {tracking.cancellationStatus !== "None" ? (
                <Badge
                  tone={
                    tracking.cancellationStatus === "Approved"
                      ? "success"
                      : tracking.cancellationStatus === "Rejected"
                        ? "neutral"
                        : "warning"
                  }
                >
                  Cancellation: {tracking.cancellationStatus}
                </Badge>
              ) : matchingFullOrder &&
                !["Completed", "Rejected", "Cancelled"].includes(tracking.status) ? (
                <Button variant="outline" onClick={() => setCancelModal(true)}>
                  Request cancellation
                </Button>
              ) : !session ? (
                <Button variant="outline" onClick={onOpenAuth}>
                  Sign in to manage cancellation
                </Button>
              ) : (
                <Badge tone="neutral">Order is {tracking.status}</Badge>
              )}
              <button type="button" onClick={() => go("orders")}>
                View all my orders
              </button>
            </section>
          </div>
        </>
      )}

      {cancelModal && (
        <div className="modal-backdrop">
          <div className="dialog">
            <button className="modal-close" onClick={() => setCancelModal(false)}>
              <Icon name="close" />
            </button>
            <h2>Request cancellation?</h2>
            <p>
              {tracking?.status === "Placed"
                ? "Staff will review your cancellation request immediately."
                : "The restaurant has accepted this order, so staff approval is required."}
            </p>
            {cancelError && <div className="auth-error-box">{cancelError}</div>}
            <label>
              Reason
              <select value={reason} onChange={(e) => setReason(e.target.value)}>
                <option>Ordered by mistake</option>
                <option>Need to change items</option>
                <option>Plans changed</option>
                <option>Taking longer than expected</option>
              </select>
            </label>
            <div>
              <Button variant="outline" onClick={() => setCancelModal(false)}>
                Keep order
              </Button>
              <Button disabled={cancelBusy} onClick={() => void handleCancelSubmit()}>
                {cancelBusy ? "Submitting..." : "Send request"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function FloorTableNode({
  table,
  selected,
  partySize,
  onSelect,
}: {
  table: FloorTableStatus;
  selected: boolean;
  partySize: number;
  onSelect: (id: string) => void;
}) {
  const chairsPerSide = Math.max(1, Math.min(4, Math.ceil(table.capacity / 2)));
  const sizeClass =
    table.capacity >= 8
      ? "size-xl"
      : table.capacity >= 6
        ? "size-lg"
        : table.capacity <= 2
          ? "size-sm"
          : "size-md";
  const stateClass = !table.active
    ? "state-inactive"
    : table.isBooked
      ? "state-booked"
      : table.tooSmall
        ? "state-small"
        : selected
          ? "state-selected"
          : "state-available";

  const statusText = !table.active
    ? "Closed"
    : table.isBooked
      ? "Booked"
      : table.tooSmall
        ? `Max ${table.capacity}`
        : selected
          ? "Selected"
          : `${table.capacity} seats`;

  const tooltip = !table.active
    ? `${table.tableCode} is currently closed`
    : table.isBooked
      ? `${table.tableCode} (${table.zone}) is already booked for this 90-minute slot`
      : table.tooSmall
        ? `${table.tableCode} seats up to ${table.capacity} guests (party size: ${partySize})`
        : `Click to select ${table.tableCode} · ${table.zone} · Up to ${table.capacity} guests`;

  return (
    <button
      type="button"
      disabled={!table.selectable}
      aria-disabled={!table.selectable}
      aria-pressed={selected}
      title={tooltip}
      onClick={() => {
        if (table.selectable) onSelect(table.id);
      }}
      className={`floor-table-node ${sizeClass} ${stateClass}`}
    >
      <span className="chair-row" aria-hidden="true">
        {Array.from({ length: chairsPerSide }).map((_, idx) => (
          <i key={idx} className="chair-cap" />
        ))}
      </span>
      <span className="table-surface">
        <strong className="tabular-nums">{table.tableCode}</strong>
        <small>{statusText}</small>
      </span>
      <span className="chair-row" aria-hidden="true">
        {Array.from({ length: chairsPerSide }).map((_, idx) => (
          <i key={idx} className="chair-cap" />
        ))}
      </span>
    </button>
  );
}

function RestaurantFloorMap({
  tables,
  selectedTableId,
  partySize,
  checking,
  onSelectTable,
  onRefresh,
}: {
  tables: FloorTableStatus[];
  selectedTableId: string;
  partySize: number;
  checking: boolean;
  onSelectTable: (id: string) => void;
  onRefresh: () => void;
}) {
  const [zoneFilter, setZoneFilter] = useState<string>("All");
  const knownOrder = ["Window Bay", "Main Dining", "Garden Courtyard"];
  const allZones = Array.from(new Set(tables.map((t) => t.zone))).sort((a, b) => {
    const ia = knownOrder.indexOf(a);
    const ib = knownOrder.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

  const visibleZones = zoneFilter === "All" ? allZones : allZones.filter((z) => z === zoneFilter);
  const selectableCount = tables.filter((t) => t.selectable).length;
  const bookedCount = tables.filter((t) => t.isBooked).length;
  const selectedTable = tables.find((t) => t.id === selectedTableId) || null;

  return (
    <div className="floor-map-shell">
      <div className="floor-map-head">
        <div>
          <h3>Select your table from the dining floor</h3>
          <p className="tabular-nums">
            {selectableCount} selectable for {partySize}{" "}
            {partySize === 1 ? "guest" : "guests"} · {bookedCount} booked this slot
          </p>
        </div>
        <button
          type="button"
          className="floor-refresh-btn"
          onClick={onRefresh}
          disabled={checking}
        >
          {checking ? "Updating..." : "Refresh map"}
        </button>
      </div>

      <div className="floor-legend" aria-label="Table availability legend">
        <span>
          <i className="legend-box available" aria-hidden="true" /> Available
        </span>
        <span>
          <i className="legend-box selected" aria-hidden="true" /> Selected
        </span>
        <span>
          <i className="legend-box booked" aria-hidden="true" /> Booked (unclickable)
        </span>
        <span>
          <i className="legend-box small" aria-hidden="true" /> Too small for {partySize}
        </span>
      </div>

      <div className="floor-zone-tabs" role="tablist" aria-label="Filter restaurant areas">
        <button
          type="button"
          role="tab"
          aria-selected={zoneFilter === "All"}
          className={zoneFilter === "All" ? "active" : ""}
          onClick={() => setZoneFilter("All")}
        >
          All Areas
        </button>
        {allZones.map((zone) => (
          <button
            key={zone}
            type="button"
            role="tab"
            aria-selected={zoneFilter === zone}
            className={zoneFilter === zone ? "active" : ""}
            onClick={() => setZoneFilter(zone)}
          >
            {zone}
          </button>
        ))}
      </div>

      <div className="floor-plan-canvas">
        <div className="facade-orientation" aria-hidden="true">
          <span>Street-View Glass Facade · Koregaon Park</span>
        </div>

        {visibleZones.map((zone) => {
          const zoneTables = tables.filter((t) => t.zone === zone);
          const zoneSubtitle =
            zone === "Window Bay"
              ? "Natural light & boulevard seating"
              : zone === "Main Dining"
                ? "Beside host desk & live tandoor pass"
                : zone === "Garden Courtyard"
                  ? "Open-air pergola & family celebration tables"
                  : "Dining section";

          return (
            <section
              key={zone}
              className={`floor-zone-block zone-${zone.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              aria-label={zone}
            >
              <header className="floor-zone-header">
                <b>{zone}</b>
                <span>{zoneSubtitle}</span>
              </header>

              {zone === "Main Dining" && (
                <div className="floor-landmarks" aria-hidden="true">
                  <span>Host Desk &amp; Entrance</span>
                  <span>Open Tandoor &amp; Kitchen Pass</span>
                </div>
              )}

              <div className="floor-table-grid">
                {zoneTables.map((t) => (
                  <FloorTableNode
                    key={t.id}
                    table={t}
                    selected={selectedTableId === t.id && t.selectable}
                    partySize={partySize}
                    onSelect={onSelectTable}
                  />
                ))}
              </div>
            </section>
          );
        })}

        <div className="courtyard-orientation" aria-hidden="true">
          <span>Courtyard Planters &amp; Outdoor Lantern Deck</span>
        </div>
      </div>

      <div className={`floor-selection-summary ${selectedTable?.selectable ? "has-selection" : ""}`}>
        {selectedTable && selectedTable.selectable ? (
          <>
            <div>
              <small>Selected Table</small>
              <strong>
                {selectedTable.tableCode} · {selectedTable.zone}
              </strong>
            </div>
            <span className="tabular-nums">Seats up to {selectedTable.capacity} guests</span>
          </>
        ) : (
          <div>
            <small>No table selected</small>
            <strong>
              {selectableCount === 0
                ? "All suitable tables are booked for this slot — try another time"
                : "Click any available table on the diagram above"}
            </strong>
          </div>
        )}
      </div>
    </div>
  );
}

function Reservation({
  session,
  settings,
  showToast,
}: {
  session: AuthSession | null;
  settings: RestaurantSettings;
  showToast: (msg: string) => void;
}) {
  const todayStr = new Date().toISOString().slice(0, 10);
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(todayStr);
  const [partySize, setPartySize] = useState(4);
  const [timeSlot, setTimeSlot] = useState("19-30");
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [checking, setChecking] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState("");
  const [customerName, setCustomerName] = useState(
    session?.customerProfile?.fullName || session?.displayName || "",
  );
  const [customerPhone, setCustomerPhone] = useState(session?.customerProfile?.phone || "");
  const [customerEmail, setCustomerEmail] = useState(session?.email || "");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedRes, setConfirmedRes] = useState<ReservationRecord | null>(null);

  const loadAvailability = async (d: string, s: string, p: number) => {
    setChecking(true);
    setError("");
    try {
      const res = await checkReservationAvailability({ date: d, timeSlot: s, partySize: p });
      setAvailability(res);
      setSelectedTableId((prev) => {
        if (prev && res.availableTables.some((t) => t.id === prev)) return prev;
        return res.recommendedTable?.id || "";
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load table availability.");
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    void loadAvailability(date, timeSlot, partySize);
    const unsubLocks = subscribeReservationLocksForDate(date, () => {
      void loadAvailability(date, timeSlot, partySize);
    });
    return () => unsubLocks();
  }, [date, timeSlot, partySize]);

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const tableObj = availability?.availableTables.find((t) => t.id === selectedTableId);
    if (!tableObj) {
      setError("Please select an available table from the floor plan.");
      return;
    }
    setSubmitting(true);
    try {
      const created = await createAtomicReservation({
        customerName,
        customerPhone,
        customerEmail,
        date,
        timeSlot,
        partySize,
        tableId: tableObj.id,
        tableCode: tableObj.tableCode,
        specialRequests,
        initialStatus: "Confirmed",
      });
      setConfirmedRes(created);
      setStep(3);
      showToast(`Table ${tableObj.tableCode} reserved for ${created.timeLabel}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete reservation.");
      void loadAvailability(date, timeSlot, partySize);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelBooked = async () => {
    if (!confirmedRes) return;
    if (!session) {
      setError("Sign in to cancel directly, or contact restaurant staff with your reference.");
      return;
    }
    const check = canCustomerModifyReservation(confirmedRes);
    if (!check.allowed) {
      setError(check.reason || "Cannot cancel.");
      return;
    }
    try {
      await updateReservationStatusAndReleaseLocks(confirmedRes, "Cancelled", {
        uid: session.uid,
        name: session.displayName,
        role: session.role,
      });
      setConfirmedRes({ ...confirmedRes, status: "Cancelled" });
      showToast("Reservation cancelled and table released");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Cancel failed.");
    }
  };

  const selectedTableMeta = availability?.availableTables.find((t) => t.id === selectedTableId);

  if (step === 3 && confirmedRes) {
    return (
      <main className="success-page">
        <div className="success-icon">
          <Icon name="calendar" size={32} />
        </div>
        <p className="eyebrow">
          {confirmedRes.status === "Cancelled" ? "RESERVATION CANCELLED" : "TABLE RESERVED"}
        </p>
        <h1>
          {confirmedRes.status === "Cancelled" ? "Reservation cancelled." : "We’ll see you soon."}
        </h1>
        <p>
          Your reservation at {settings.restaurantName} is{" "}
          <strong>{confirmedRes.status.toLowerCase()}</strong>.
        </p>
        {error && <div className="auth-error-box">{error}</div>}
        <div className="reference-card">
          <div>
            <span>Reservation reference</span>
            <strong>#{confirmedRes.reservationRef}</strong>
          </div>
          <Badge tone={confirmedRes.status === "Cancelled" ? "neutral" : "success"}>
            {confirmedRes.status}
          </Badge>
          <hr />
          <div>
            <span>Date &amp; time</span>
            <b>
              {confirmedRes.date} · {confirmedRes.timeLabel}
            </b>
          </div>
          <div>
            <span>Party size &amp; table</span>
            <b>
              {confirmedRes.partySize} guests · {confirmedRes.tableCode}
            </b>
          </div>
          <div>
            <span>Duration &amp; grace period</span>
            <b>
              {confirmedRes.durationMinutes} minutes ({confirmedRes.gracePeriodMinutes}-min grace)
            </b>
          </div>
        </div>
        <div className="success-actions">
          <Button
            variant="outline"
            onClick={() => {
              setConfirmedRes(null);
              setStep(1);
            }}
          >
            Book another table
          </Button>
          {confirmedRes.status !== "Cancelled" && (
            <Button variant="ghost" onClick={() => void handleCancelBooked()}>
              Cancel reservation
            </Button>
          )}
        </div>
        <small>Modify or cancel up to 2 hours before. A 15-minute grace period applies.</small>
      </main>
    );
  }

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
          Plan a relaxed meal at {settings.restaurantName}. Pick your date, slot, and exact dining
          table right from our live restaurant floor plan—free, with no advance payment.
        </p>
        <div className="reservation-points">
          <span>
            <Icon name="clock" /> {settings.reservationDurationMinutes}-minute reservation
          </span>
          <span>
            <Icon name="check" /> Visual seat-map table selection across 3 dining areas
          </span>
          <span>
            <Icon name="calendar" /> Modify or cancel up to {settings.reservationModifyCutoffHours}{" "}
            hours before ({settings.reservationGraceMinutes}-min grace period)
          </span>
        </div>
      </section>

      <section className="reservation-form reservation-form-wide">
        <div className="form-progress">
          <span className="active">1</span>
          <i></i>
          <span className={step > 1 ? "active" : ""}>2</span>
          <div>
            <b>{step === 1 ? "Choose date, slot & table on floor plan" : "Your details"}</b>
            <small>Step {step} of 2</small>
          </div>
        </div>

        {error && <div className="auth-error-box">{error}</div>}

        {step === 1 ? (
          <>
            <div className="field-grid">
              <label>
                Date
                <input
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label>
                Party size
                <select value={partySize} onChange={(e) => setPartySize(Number(e.target.value))}>
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>Preferred time (90-minute slot)</label>
            <div className="time-grid">
              {RESERVATION_SLOTS.map(({ slot, label }) => {
                const slotMeta = availability?.slotAvailability.find((x) => x.slot === slot);
                const full = slotMeta && slotMeta.availableCount === 0;
                return (
                  <button
                    type="button"
                    disabled={Boolean(full)}
                    className={timeSlot === slot ? "selected" : ""}
                    onClick={() => setTimeSlot(slot)}
                    key={slot}
                  >
                    {label}
                    {slotMeta && (
                      <small style={{ display: "block", fontSize: 9, opacity: 0.75 }}>
                        {full ? "Full" : `${slotMeta.availableCount} tables`}
                      </small>
                    )}
                  </button>
                );
              })}
            </div>

            {availability ? (
              <RestaurantFloorMap
                tables={availability.allTables || []}
                selectedTableId={selectedTableId}
                partySize={partySize}
                checking={checking}
                onSelectTable={(id) => {
                  setSelectedTableId(id);
                  setError("");
                }}
                onRefresh={() => void loadAvailability(date, timeSlot, partySize)}
              />
            ) : (
              <div className="floor-loading-box">Loading live restaurant floor plan...</div>
            )}

            <div className="sample-note">
              Booked tables are locked in real time for 90-minute windows and cannot be clicked.
              Table capacities across the 20 tables remain configurable by restaurant staff.
            </div>

            <Button
              className="full-btn"
              disabled={checking || !selectedTableMeta}
              onClick={() => setStep(2)}
            >
              {selectedTableMeta
                ? `Continue with ${selectedTableMeta.tableCode} (${selectedTableMeta.zone})`
                : "Select an available table to continue"}{" "}
              <Icon name="arrow" />
            </Button>
          </>
        ) : (
          <form onSubmit={(e) => void handleConfirm(e)}>
            <button type="button" className="back-link" onClick={() => setStep(1)}>
              ← Change date, time or table on floor plan
            </button>
            <div className="selected-slot">
              <Icon name="calendar" />
              <div>
                <small>{date}</small>
                <b>
                  {RESERVATION_SLOTS.find((s) => s.slot === timeSlot)?.label} · {partySize} guests ·{" "}
                  {selectedTableMeta?.tableCode} ({selectedTableMeta?.zone})
                </b>
              </div>
              <Badge tone="success">Selected</Badge>
            </div>
            <div className="field-grid">
              <label>
                Full name
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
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
              <label className="full">
                Email <small>Optional</small>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <label className="full">
                Special requests <small>Optional</small>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Accessibility, occasion or seating request"
                  maxLength={300}
                />
              </label>
            </div>
            <Button type="submit" className="full-btn" disabled={submitting}>
              {submitting ? "Confirming reservation..." : "Confirm free reservation"}
            </Button>
            <p className="form-terms">
              By confirming, you acknowledge the 90-minute duration and 15-minute grace period.
            </p>
          </form>
        )}
      </section>
    </main>
  );
}

function MyAccount({
  session,
  orders,
  reservations,
  onOpenAuth,
  onTrackOrder,
  showToast,
  go,
}: {
  session: AuthSession | null;
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  onOpenAuth: () => void;
  onTrackOrder: (ref: string) => void;
  showToast: (m: string) => void;
  go: (p: CustomerPage) => void;
}) {
  const [tab, setTab] = useState<"orders" | "reservations" | "profile">("orders");

  if (!session) {
    return (
      <main className="page-shell narrow">
        <EmptyState
          title="Sign in to view your orders & reservations"
          text="Sign in with Google or Email/Password to access your order history, request cancellations, and modify table reservations."
          cta="Sign in / Create account"
          onClick={onOpenAuth}
        />
      </main>
    );
  }

  const initials = session.displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("") || "DE";

  const activeOrder = orders.find(
    (o) => !["Completed", "Rejected", "Cancelled"].includes(o.status),
  );

  const handleCancelRes = async (r: ReservationRecord) => {
    const check = canCustomerModifyReservation(r);
    if (!check.allowed) {
      showToast(check.reason || "Cannot cancel reservation.");
      return;
    }
    await updateReservationStatusAndReleaseLocks(r, "Cancelled", {
      uid: session.uid,
      name: session.displayName,
      role: session.role,
    });
    showToast(`Reservation #${r.reservationRef} cancelled`);
  };

  return (
    <main className="page-shell account-page">
      <div className="profile-banner">
        <div className="avatar">{initials}</div>
        <div>
          <p>Welcome back</p>
          <h1>{session.displayName}</h1>
          <span>
            {session.customerProfile?.phone || "No phone saved"} · {session.email}
          </span>
        </div>
        <Button variant="outline" onClick={() => void signOutUser()}>
          Sign out
        </Button>
      </div>

      <div className="account-tabs">
        <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>
          Orders ({orders.length})
        </button>
        <button
          className={tab === "reservations" ? "active" : ""}
          onClick={() => setTab("reservations")}
        >
          Reservations ({reservations.length})
        </button>
        <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
          Profile
        </button>
      </div>

      {tab === "orders" && (
        <>
          {activeOrder && (
            <section className="current-order">
              <div>
                <Badge tone="info">{activeOrder.status}</Badge>
                <h2>Order #{activeOrder.orderRef}</h2>
                <p>
                  {activeOrder.itemCount} items · {activeOrder.mode} · ₹{activeOrder.total}
                </p>
              </div>
              <div className="mini-progress">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <Button onClick={() => onTrackOrder(activeOrder.orderRef)}>Track order</Button>
            </section>
          )}
          <h2 className="subheading">Order history</h2>
          {orders.length === 0 ? (
            <EmptyState
              title="No orders yet"
              text="Orders placed while signed in appear here."
              onClick={() => go("menu")}
            />
          ) : (
            <div className="history-list">
              {orders.map((o) => (
                <article
                  key={o.id}
                  onClick={() => onTrackOrder(o.orderRef)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="history-icon">
                    <Icon name="order" />
                  </div>
                  <div>
                    <b>#{o.orderRef}</b>
                    <p>
                      {o.itemsSummary} · {o.mode} · ₹{o.total}
                    </p>
                  </div>
                  <span>
                    {formatTimestamp(o.createdAt)}
                    <small>{o.paymentMethod}</small>
                  </span>
                  <Badge
                    tone={
                      o.status === "Completed" || o.status === "Ready for Pickup"
                        ? "success"
                        : o.status === "Preparing" || o.status === "Confirmed"
                          ? "info"
                          : "warning"
                    }
                  >
                    {o.status}
                  </Badge>
                  <Icon name="chevron" />
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "reservations" && (
        <>
          {reservations.length === 0 ? (
            <EmptyState
              title="No reservations yet"
              text="Book a free 90-minute table reservation anytime."
              cta="Reserve a table"
              onClick={() => go("reservations")}
            />
          ) : (
            <div className="history-list">
              {reservations.map((r) => {
                const mod = canCustomerModifyReservation(r);
                return (
                  <article key={r.id}>
                    <div className="history-icon">
                      <Icon name="calendar" />
                    </div>
                    <div>
                      <b>
                        #{r.reservationRef} · Table {r.tableCode}
                      </b>
                      <p>
                        {r.date} at {r.timeLabel} · {r.partySize} guests ({r.durationMinutes} min)
                      </p>
                    </div>
                    <Badge
                      tone={
                        r.status === "Confirmed" || r.status === "Seated"
                          ? "success"
                          : r.status === "Cancelled" || r.status === "No-Show"
                            ? "neutral"
                            : "warning"
                      }
                    >
                      {r.status}
                    </Badge>
                    {mod.allowed && (
                      <Button variant="outline" onClick={() => void handleCancelRes(r)}>
                        Cancel
                      </Button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {tab === "profile" && (
        <section className="panel settings-form">
          <h2>Account details</h2>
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
              Account role
              <input value={session.role} readOnly />
            </label>
            <label>
              Email verification
              <input value={session.emailVerified ? "Verified" : "Unverified"} readOnly />
            </label>
          </div>
        </section>
      )}
    </main>
  );
}

function CustomerFooter({
  go,
  settings,
  switchPortal,
}: {
  go: (p: CustomerPage) => void;
  settings: RestaurantSettings;
  switchPortal: (p: Portal) => void;
}) {
  return (
    <footer className="customer-footer">
      <div>
        <Logo light />
        <p>Restaurant ordering and reservations, made refreshingly simple.</p>
      </div>
      <div>
        <b>Explore</b>
        <button onClick={() => go("menu")}>Menu</button>
        <button onClick={() => go("reservations")}>Reservations</button>
        <button onClick={() => go("tracking")}>Track order</button>
        <button onClick={() => go("orders")}>My orders</button>
      </div>
      <div>
        <b>Visit us</b>
        <p>
          {settings.restaurantName}
          <br />
          {settings.address || `${settings.city}, ${settings.state}`}
          <br />
          {settings.cuisines}
        </p>
      </div>
      <div>
        <b>Operations portals</b>
        <button onClick={() => switchPortal("staff")}>Staff portal</button>
        <button onClick={() => switchPortal("kitchen")}>Kitchen board</button>
        <button onClick={() => switchPortal("admin")}>Administration</button>
      </div>
      <small>© {new Date().getFullYear()} DineEase · The Urban Tadka · Payment Test Mode Active.</small>
    </footer>
  );
}
