import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { PortalSwitcher } from "./components/SharedUI";
import { CustomerPortal } from "./portals/CustomerPortal";
import { StaffPortal } from "./portals/StaffPortal";
import { KitchenPortal } from "./portals/KitchenPortal";
import { AdminPortal } from "./portals/AdminPortal";
import {
  DEFAULT_SETTINGS,
  SAMPLE_CATEGORIES,
  SAMPLE_CUSTOMIZATIONS,
  SAMPLE_MENU_ITEMS,
  SAMPLE_TABLES,
} from "./data/seedData";
import {
  resolveAuthSession,
  subscribeCustomizations,
  subscribeMenuCategories,
  subscribeMenuItems,
  subscribeSettings,
  subscribeTables,
} from "./services/firestoreService";
import type {
  AuthSession,
  CustomizationGroup,
  MenuCategory,
  MenuItem,
  Portal,
  RestaurantSettings,
  RestaurantTable,
} from "./types";

function DineEaseApp() {
  const [portal, setPortal] = useState<Portal>("customer");
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [customizations, setCustomizations] = useState<CustomizationGroup[]>([]);
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [settings, setSettings] = useState<RestaurantSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setSession(null);
        setAuthLoading(false);
        return;
      }
      setAuthLoading(true);
      try {
        const resolved = await resolveAuthSession(fbUser);
        setSession(resolved);
      } catch {
        setSession(null);
      } finally {
        setAuthLoading(false);
      }
    });

    const u1 = subscribeMenuCategories(setCategories);
    const u2 = subscribeMenuItems(setMenuItems);
    const u3 = subscribeCustomizations(setCustomizations);
    const u4 = subscribeTables(setTables);
    const u5 = subscribeSettings(setSettings);

    return () => {
      unsubAuth();
      u1();
      u2();
      u3();
      u4();
      u5();
    };
  }, []);

  const catalogFromFirestore = menuItems.length > 0;
  const effectiveCategories = categories.length > 0 ? categories : SAMPLE_CATEGORIES;
  const effectiveMenuItems = menuItems.length > 0 ? menuItems : SAMPLE_MENU_ITEMS;
  const effectiveCustomizations =
    customizations.length > 0 ? customizations : SAMPLE_CUSTOMIZATIONS;
  const effectiveTables = tables.length > 0 ? tables : SAMPLE_TABLES;

  return (
    <>
      <PortalSwitcher portal={portal} setPortal={setPortal} />
      {portal === "customer" && (
        <CustomerPortal
          switchPortal={setPortal}
          session={session}
          categories={effectiveCategories}
          menuItems={effectiveMenuItems}
          customizations={effectiveCustomizations}
          settings={settings}
          catalogFromFirestore={catalogFromFirestore}
        />
      )}
      {portal === "staff" && (
        <StaffPortal
          switchPortal={setPortal}
          session={session}
          authLoading={authLoading}
          categories={effectiveCategories}
          menuItems={effectiveMenuItems}
          customizations={effectiveCustomizations}
          tables={effectiveTables}
          settings={settings}
        />
      )}
      {portal === "kitchen" && (
        <KitchenPortal
          switchPortal={setPortal}
          session={session}
          authLoading={authLoading}
        />
      )}
      {portal === "admin" && (
        <AdminPortal
          switchPortal={setPortal}
          session={session}
          authLoading={authLoading}
          menuItems={effectiveMenuItems}
          tables={effectiveTables}
          settings={settings}
          catalogFromFirestore={catalogFromFirestore}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DineEaseApp />
    </ErrorBoundary>
  );
}
