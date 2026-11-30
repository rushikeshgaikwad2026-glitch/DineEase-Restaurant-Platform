import express, { type Request, type Response, type NextFunction } from "express";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { initializeApp, getApps, getApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const firebaseConfigPath = path.resolve(__dirname, "firebase-applet-config.json");
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, "utf8")) as {
  projectId: string;
  firestoreDatabaseId: string;
  apiKey: string;
};

// Initialize Firebase Admin ONLY for verifyIdToken (requires no IAM, works on Starter Tier)
const adminApp = getApps().length
  ? getApp()
  : initializeApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAuth(adminApp);

const SIGNING_SECRET =
  process.env.ORDER_SIGNING_SECRET && process.env.ORDER_SIGNING_SECRET.length >= 16
    ? process.env.ORDER_SIGNING_SECRET
    : crypto.randomBytes(32).toString("hex");

// Bounded in-memory idempotency cache for duplicate order submission protection
const recentSubmissions = new Map<string, { createdAt: number; payload: unknown }>();
function pruneIdempotencyCache() {
  const cutoff = Date.now() - 10 * 60 * 1000;
  for (const [k, v] of recentSubmissions.entries()) {
    if (v.createdAt < cutoff) recentSubmissions.delete(k);
  }
  if (recentSubmissions.size > 500) {
    const oldestKey = recentSubmissions.keys().next().value;
    if (oldestKey) recentSubmissions.delete(oldestKey);
  }
}

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreValue> } };

function decodeFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if ("stringValue" in val) return val.stringValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("booleanValue" in val) return val.booleanValue;
  if ("arrayValue" in val) return (val.arrayValue.values || []).map(decodeFirestoreValue);
  if ("mapValue" in val) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val.mapValue.fields || {})) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

async function fetchPublicCollection(collectionName: string): Promise<Record<string, unknown>[]> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId,
  )}/databases/${encodeURIComponent(
    firebaseConfig.firestoreDatabaseId,
  )}/documents:runQuery?key=${encodeURIComponent(firebaseConfig.apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: collectionName }],
        limit: 200,
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Firestore REST query failed for ${collectionName}: ${res.status}`);
  }
  const rows = (await res.json()) as Array<{
    document?: { name: string; fields?: Record<string, FirestoreValue> };
  }>;
  return rows
    .filter((r) => r.document)
    .map((r) => {
      const doc = r.document!;
      const id = doc.name.split("/").pop() || "";
      const decoded: Record<string, unknown> = { id };
      for (const [k, v] of Object.entries(doc.fields || {})) {
        decoded[k] = decodeFirestoreValue(v);
      }
      return decoded;
    });
}

async function fetchPublicDocument(
  collectionName: string,
  docId: string,
): Promise<Record<string, unknown> | null> {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId,
  )}/databases/${encodeURIComponent(
    firebaseConfig.firestoreDatabaseId,
  )}/documents/${encodeURIComponent(collectionName)}/${encodeURIComponent(
    docId,
  )}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;

  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Firestore REST fetch failed for ${collectionName}/${docId}: ${res.status}`);
  }
  const doc = (await res.json()) as { fields?: Record<string, FirestoreValue> };
  const decoded: Record<string, unknown> = { id: docId };
  for (const [k, v] of Object.entries(doc.fields || {})) {
    decoded[k] = decodeFirestoreValue(v);
  }
  return decoded;
}

interface AuthedRequest extends Request {
  verifiedUid?: string;
  verifiedEmail?: string;
}

async function optionalVerifyAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) {
      try {
        const decoded = await adminAuth.verifyIdToken(token);
        req.verifiedUid = decoded.uid;
        req.verifiedEmail = decoded.email;
      } catch {
        // Invalid token falls back to unauthenticated for optional endpoints
      }
    }
  }
  next();
}

async function requireVerifyAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing Authorization Bearer token." });
    return;
  }
  const token = authHeader.slice(7).trim();
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.verifiedUid = decoded.uid;
    req.verifiedEmail = decoded.email;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired authentication token." });
  }
}

const SLOT_ORDER = [
  "12-00",
  "12-30",
  "13-00",
  "13-30",
  "14-00",
  "14-30",
  "18-00",
  "18-30",
  "19-00",
  "19-30",
  "20-00",
  "20-30",
  "21-00",
  "21-30",
  "22-00",
  "22-30",
];

function get90MinBlocks(startSlot: string): string[] {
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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  // Health check endpoint (non-secret project metadata only)
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "DineEase API",
      projectId: firebaseConfig.projectId,
      databaseId: firebaseConfig.firestoreDatabaseId,
      paymentMode: "TEST_MODE",
      timestamp: new Date().toISOString(),
    });
  });

  // Verify Firebase Auth ID token
  app.post("/api/auth/verify-session", requireVerifyAuth, (req: AuthedRequest, res) => {
    res.json({
      verified: true,
      uid: req.verifiedUid,
      email: req.verifiedEmail || null,
    });
  });

  // Server-side order validation, price calculation & duplicate submission protection
  app.post("/api/orders/prepare", optionalVerifyAuth, async (req: AuthedRequest, res) => {
    try {
      const body = req.body as {
        idempotencyKey?: unknown;
        customerName?: unknown;
        customerPhone?: unknown;
        customerEmail?: unknown;
        mode?: unknown;
        tableNumber?: unknown;
        paymentMethod?: unknown;
        orderNote?: unknown;
        items?: Array<{
          menuItemId?: unknown;
          qty?: unknown;
          spiceLevel?: unknown;
          addons?: unknown;
          note?: unknown;
        }>;
      };

      if (typeof body.idempotencyKey === "string" && body.idempotencyKey.length > 0) {
        const cached = recentSubmissions.get(body.idempotencyKey);
        if (cached) {
          res.json({ ...(cached.payload as object), deduplicated: true });
          return;
        }
      }

      const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
      const customerPhone = typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
      const customerEmail = typeof body.customerEmail === "string" ? body.customerEmail.trim() : "";
      const mode = body.mode;
      const paymentMethod = body.paymentMethod;
      const orderNote = typeof body.orderNote === "string" ? body.orderNote.trim().slice(0, 300) : "";
      const tableNumber =
        typeof body.tableNumber === "string" ? body.tableNumber.trim().slice(0, 24) : "";

      if (customerName.length < 2 || customerName.length > 100) {
        res.status(400).json({ error: "Please enter a valid customer name (2–100 characters)." });
        return;
      }
      if (customerPhone.length < 7 || customerPhone.length > 32) {
        res.status(400).json({ error: "Please enter a valid mobile number." });
        return;
      }
      if (mode === "Delivery" || mode === "Home Delivery") {
        res.status(400).json({
          error: "Home delivery is not available in this initial release. Choose Takeaway or Dine-in.",
        });
        return;
      }
      if (mode !== "Takeaway" && mode !== "Dine-in") {
        res.status(400).json({ error: "Order mode must be Takeaway or Dine-in." });
        return;
      }
      if (
        paymentMethod !== "UPI" &&
        paymentMethod !== "Debit / Credit Card" &&
        paymentMethod !== "Cash at Restaurant"
      ) {
        res.status(400).json({ error: "Unsupported payment method." });
        return;
      }
      if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
        res.status(400).json({ error: "Your cart must contain between 1 and 50 items." });
        return;
      }

      // Fetch authoritative catalog & settings from Firestore
      const [menuDocsRaw, customizationDocsRaw, settingsDoc] = await Promise.all([
        fetchPublicCollection("menuItems"),
        fetchPublicCollection("customizations"),
        fetchPublicDocument("restaurantSettings", "main"),
      ]);

      const { SAMPLE_MENU_ITEMS, SAMPLE_CUSTOMIZATIONS } = await import("./src/data/seedData.ts");
      const menuMap = new Map<string, Record<string, unknown>>();
      const isLegacy12Sample =
        menuDocsRaw.length > 0 &&
        menuDocsRaw.length <= 12 &&
        menuDocsRaw.every((d) => d.isSample === true);

      if (menuDocsRaw.length === 0 || isLegacy12Sample) {
        for (const item of SAMPLE_MENU_ITEMS) {
          menuMap.set(item.id, item as unknown as Record<string, unknown>);
        }
      }
      for (const doc of menuDocsRaw) {
        menuMap.set(String(doc.id), doc);
      }

      const customizationDocs =
        customizationDocsRaw.length > 0
          ? customizationDocsRaw
          : (SAMPLE_CUSTOMIZATIONS as unknown as Record<string, unknown>[]);

      const addonPriceMap = new Map<string, number>();
      for (const cust of customizationDocs) {
        if (Array.isArray(cust.options)) {
          for (const opt of cust.options) {
            if (opt && typeof opt === "object") {
              const o = opt as { label?: unknown; priceDelta?: unknown };
              if (typeof o.label === "string" && typeof o.priceDelta === "number") {
                addonPriceMap.set(o.label, Math.max(0, o.priceDelta));
              }
            }
          }
        }
      }

      let subtotal = 0;
      let itemCount = 0;
      const verifiedItems: Array<{
        menuItemId: string;
        menuItemName: string;
        unitPrice: number;
        qty: number;
        spiceLevel: string;
        addons: string[];
        lineTotal: number;
        note: string;
      }> = [];

      for (const rawItem of body.items) {
        if (typeof rawItem.menuItemId !== "string" || !rawItem.menuItemId) {
          res.status(400).json({ error: "Invalid menu item ID." });
          return;
        }
        const qty = Number(rawItem.qty);
        if (!Number.isInteger(qty) || qty < 1 || qty > 50) {
          res.status(400).json({ error: "Item quantity must be an integer between 1 and 50." });
          return;
        }
        const menuDoc = menuMap.get(rawItem.menuItemId);
        if (!menuDoc) {
          res.status(400).json({ error: `Menu item "${rawItem.menuItemId}" not found.` });
          return;
        }
        if (menuDoc.isAvailable !== true) {
          res.status(400).json({
            error: `"${String(menuDoc.name)}" is currently unavailable and cannot be ordered.`,
          });
          return;
        }

        const basePrice = Number(menuDoc.price);
        const addons = Array.isArray(rawItem.addons)
          ? rawItem.addons.filter((a): a is string => typeof a === "string").slice(0, 10)
          : [];
        const addonDelta = addons.reduce((acc, label) => acc + (addonPriceMap.get(label) || 0), 0);
        const unitPrice = Number((basePrice + addonDelta).toFixed(2));
        const lineTotal = Number((unitPrice * qty).toFixed(2));
        const spiceLevel =
          typeof rawItem.spiceLevel === "string" && rawItem.spiceLevel.trim()
            ? rawItem.spiceLevel.trim().slice(0, 32)
            : "Medium";
        const note = typeof rawItem.note === "string" ? rawItem.note.trim().slice(0, 240) : "";

        subtotal += lineTotal;
        itemCount += qty;
        verifiedItems.push({
          menuItemId: rawItem.menuItemId,
          menuItemName: String(menuDoc.name),
          unitPrice,
          qty,
          spiceLevel,
          addons,
          lineTotal,
          note,
        });
      }

      const chargesConfigured = settingsDoc?.applicableChargesConfigured === true;
      const chargesRate = chargesConfigured ? Number(settingsDoc?.applicableChargesRate || 0) : 0;
      const charges = chargesConfigured ? Number(((subtotal * chargesRate) / 100).toFixed(2)) : 0;
      const total = Number((subtotal + charges).toFixed(2));

      const orderId = `ord_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
      const numericSuffix = Math.floor(1050 + (Date.now() % 8900));
      const orderRef = `DE-${numericSuffix}`;
      const itemsSummary = verifiedItems
        .map((i) => `${i.qty}× ${i.menuItemName}`)
        .join(", ")
        .slice(0, 390);

      const paymentStatus =
        paymentMethod === "Cash at Restaurant" ? "Pay at Counter" : "Simulated Paid";
      const paymentReference =
        paymentMethod === "UPI"
          ? `SIM-UPI-${crypto.randomBytes(4).toString("hex").toUpperCase()}`
          : paymentMethod === "Debit / Credit Card"
            ? `SIM-CARD-${crypto.randomBytes(4).toString("hex").toUpperCase()}`
            : `CASH-${orderRef}`;

      const canonical = `${orderId}|${orderRef}|${total}|${itemCount}|${mode}|${paymentMethod}`;
      const serverSignature = crypto
        .createHmac("sha256", SIGNING_SECRET)
        .update(canonical)
        .digest("hex");

      const responsePayload = {
        orderId,
        orderRef,
        customerUid: req.verifiedUid || "",
        isGuest: !req.verifiedUid,
        customerName,
        customerPhone,
        customerEmail,
        mode,
        tableNumber,
        paymentMethod,
        paymentStatus,
        paymentReference,
        testMode: true,
        subtotal,
        charges,
        total,
        itemCount,
        itemsSummary,
        orderNote,
        estimatedPrepMinutes: 25,
        verifiedItems,
        serverSignature,
      };

      if (typeof body.idempotencyKey === "string" && body.idempotencyKey.length > 0) {
        pruneIdempotencyCache();
        recentSubmissions.set(body.idempotencyKey, {
          createdAt: Date.now(),
          payload: responsePayload,
        });
      }

      res.json(responsePayload);
    } catch (err) {
      console.error("Order preparation error:", err);
      res.status(500).json({ error: "Unable to validate order on server. Please try again." });
    }
  });

  // Clearly labelled TEST_MODE payment simulation endpoint
  app.post("/api/payments/simulate", (req, res) => {
    const { method, amount } = req.body as { method?: unknown; amount?: unknown };
    if (
      method !== "UPI" &&
      method !== "Debit / Credit Card" &&
      method !== "Cash at Restaurant"
    ) {
      res.status(400).json({ error: "Invalid payment method." });
      return;
    }
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount < 0 || numericAmount > 600000) {
      res.status(400).json({ error: "Invalid payment amount." });
      return;
    }

    const prefix =
      method === "UPI" ? "SIM-UPI" : method === "Debit / Credit Card" ? "SIM-CARD" : "CASH-COUNTER";

    res.json({
      testMode: true,
      notice: "Simulated payment test mode only. No real financial transaction occurred.",
      method,
      amount: numericAmount,
      status: method === "Cash at Restaurant" ? "Pay at Counter" : "Simulated Paid",
      referenceCode: `${prefix}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
      processedAt: new Date().toISOString(),
    });
  });

  // Server-side reservation availability & 90-minute conflict check
  app.post("/api/reservations/check-availability", async (req, res) => {
    try {
      const { date, timeSlot, partySize } = req.body as {
        date?: unknown;
        timeSlot?: unknown;
        partySize?: unknown;
      };

      if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        res.status(400).json({ error: "Invalid reservation date (expected YYYY-MM-DD)." });
        return;
      }
      const size = Number(partySize);
      if (!Number.isInteger(size) || size < 1 || size > 30) {
        res.status(400).json({ error: "Party size must be between 1 and 30 guests." });
        return;
      }

      const [tablesRaw, locks] = await Promise.all([
        fetchPublicCollection("restaurantTables"),
        fetchPublicCollection("reservationLocks"),
      ]);

      const { SAMPLE_TABLES } = await import("./src/data/seedData.ts");
      const tables =
        tablesRaw.length > 0
          ? tablesRaw
          : (SAMPLE_TABLES as unknown as Record<string, unknown>[]);

      const activeTables = tables
        .filter((t) => t.active === true)
        .sort((a, b) => Number(a.capacity || 4) - Number(b.capacity || 4));

      const activeLocksForDate = locks.filter(
        (l) => l.date === date && l.status === "Active",
      );

      const lockedByTable = new Map<string, Set<string>>();
      for (const l of activeLocksForDate) {
        const tId = String(l.tableId);
        if (!lockedByTable.has(tId)) lockedByTable.set(tId, new Set());
        lockedByTable.get(tId)!.add(String(l.blockSlot));
      }

      const isTableFreeForSlot = (tableId: string, slot: string) => {
        const blocks = get90MinBlocks(slot);
        if (blocks.length === 0) return false;
        const locked = lockedByTable.get(tableId);
        if (!locked) return true;
        return blocks.every((b) => !locked.has(b));
      };

      // Compute availability for each standard evening/lunch slot
      const slotAvailability = SLOT_ORDER.map((slot) => {
        const suitableTables = activeTables.filter(
          (t) => Number(t.capacity || 4) >= size && isTableFreeForSlot(String(t.id), slot),
        );
        return {
          slot,
          availableCount: suitableTables.length,
        };
      });

      const requestedSlot =
        typeof timeSlot === "string" && /^\d{2}-\d{2}$/.test(timeSlot) ? timeSlot : "19-30";

      const allTables = [...tables]
        .sort((a, b) =>
          String(a.tableCode || a.id).localeCompare(String(b.tableCode || b.id), undefined, {
            numeric: true,
          }),
        )
        .map((t) => {
          const id = String(t.id);
          const capacity = Number(t.capacity || 4);
          const active = t.active === true;
          const isBooked = !isTableFreeForSlot(id, requestedSlot);
          const tooSmall = capacity < size;
          return {
            id,
            tableCode: String(t.tableCode),
            label: String(t.label),
            capacity,
            capacityConfigured: Boolean(t.capacityConfigured),
            zone: String(t.zone || "Main Dining"),
            active,
            isBooked,
            tooSmall,
            selectable: active && !isBooked && !tooSmall,
          };
        });

      const availableTables = activeTables
        .filter((t) => Number(t.capacity || 4) >= size && isTableFreeForSlot(String(t.id), requestedSlot))
        .map((t) => ({
          id: String(t.id),
          tableCode: String(t.tableCode),
          label: String(t.label),
          capacity: Number(t.capacity || 4),
          capacityConfigured: Boolean(t.capacityConfigured),
          zone: String(t.zone || "Main Dining"),
        }));

      res.json({
        date,
        timeSlot: requestedSlot,
        partySize: size,
        durationMinutes: 90,
        gracePeriodMinutes: 15,
        availableTables,
        allTables,
        recommendedTable: availableTables[0] || null,
        slotAvailability,
      });
    } catch (err) {
      console.error("Availability check error:", err);
      res.status(500).json({ error: "Unable to check table availability." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const port = parseInt(process.env.PORT || "3000", 10);
  app.listen(port, "0.0.0.0", () => {
    console.log(`DineEase server running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start DineEase server:", err);
  process.exit(1);
});
