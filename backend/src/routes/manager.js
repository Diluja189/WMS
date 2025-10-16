import { Router } from "express";
import bcrypt from "bcryptjs";
import { authRequired, requireRole } from "../middleware/auth.js";
import { pool } from "../db.js";

const router = Router();
router.use(authRequired, requireRole("manager"));

// ====================== DASHBOARD SUMMARY ======================
router.get("/dashboard", async (req, res) => {
  try {
    const [[{ stock = 0 }]] = await pool.query("SELECT COUNT(*) AS stock FROM products");
    const [[{ orders = 0 }]] = await pool.query("SELECT COUNT(*) AS orders FROM sales_orders");
    const [[{ expenses = 0 }]] = await pool.query("SELECT COALESCE(SUM(amount),0) AS expenses FROM expenses");
    const [[{ purchase = 0 }]] = await pool.query("SELECT COUNT(*) AS purchase FROM purchase_requests WHERE status='APPROVED'");
    res.json({ stock, orders, expenses, purchase });
  } catch (e) {
    console.error(e);
    res.json({ stock: 0, orders: 0, expenses: 0, purchase: 0 });
  }
});

// ====================== PURCHASE APPROVALS ======================
router.get("/purchase-approvals", async (req, res) => {
  // Return pending requests with product and supplier info
  const [rows] = await pool.query(
    `SELECT pr.id, pr.qty, pr.status, pr.created_at,
            pr.remarks,
            p.id AS item_id, p.sku AS item_sku, p.name AS item_name,
            s.user_id AS supplier_id, s.company AS supplier_company
       FROM purchase_requests pr
       LEFT JOIN products p ON p.id = pr.item_id
       LEFT JOIN suppliers s ON s.user_id = pr.supplier_id
      WHERE pr.status='PENDING'
      ORDER BY pr.created_at DESC`
  );
  res.json(rows);
});

router.post("/purchase-approvals/:id/approve", async (req, res) => {
  const { id } = req.params;
  // Approve the request
  await pool.query("UPDATE purchase_requests SET status='APPROVED' WHERE id=?", [id]);
  // Create a purchase order for the supplier so they can see/act on it
  try {
    const [[pr]] = await pool.query("SELECT supplier_id FROM purchase_requests WHERE id=?", [id]);
    if (pr && pr.supplier_id) {
      await pool.query(
        "INSERT INTO purchase_orders (supplier_id, status) VALUES (?, 'PENDING')",
        [pr.supplier_id]
      );
    }
  } catch (e) {
    console.warn("Create PO from PR approve failed:", e);
  }
  await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Approved purchase request #${id}`]);
  res.json({ ok: true });
});

router.post("/purchase-approvals/:id/reject", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE purchase_requests SET status='REJECTED' WHERE id=?", [id]);
  await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Rejected purchase request #${id}`]);
  res.json({ ok: true });
});

// Delete a purchase request: soft-delete so staff can see it was deleted
router.delete("/purchase-approvals/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("UPDATE purchase_requests SET status='DELETED' WHERE id=?", [id]);
  } catch (e) {
    if (e && e.code === 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD') {
      // Fallback when enum lacks DELETED: mark as REJECTED
      await pool.query("UPDATE purchase_requests SET status='REJECTED' WHERE id=?", [id]);
    } else {
      throw e;
    }
  }
  await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Deleted purchase request #${id}`]);
  res.json({ ok: true });
});

// ====================== QC APPROVALS ======================
router.get("/qc-approvals", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM qc_reports WHERE status='PENDING' ORDER BY created_at DESC");
  res.json(rows);
});

router.post("/qc-approvals/:id/approve", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE qc_reports SET status='APPROVED' WHERE id=?", [id]);
  try {
    await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Approved QC report #${id}`]);
  } catch (_) {}
  res.json({ ok: true });
});

// ====================== SALES APPROVALS ======================
router.get("/sales-approvals", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM sales_orders WHERE status='PENDING' ORDER BY created_at DESC");
  res.json(rows);
});

router.post("/sales-approvals/:id/approve", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE sales_orders SET status='APPROVED' WHERE id=?", [id]);
  try {
    await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Approved sales order #${id}`]);
  } catch (_) {}
  res.json({ ok: true });
});

router.post("/dispatch-confirmation/:id/confirm", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE sales_orders SET status='DISPATCH_CONFIRMED' WHERE id=?", [id]);
  try {
    await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Confirmed dispatch for order #${id}`]);
  } catch (_) {}
  res.json({ ok: true });
});

// ====================== EXPENSE APPROVALS ======================
router.get("/expense-approvals", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM expenses WHERE status='PENDING' ORDER BY created_at DESC");
  res.json(rows);
});

router.post("/expense-approvals/:id/approve", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE expenses SET status='APPROVED' WHERE id=?", [id]);
  try {
    await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Approved expense #${id}`]);
  } catch (_) {}
  res.json({ ok: true });
});

// ====================== RETURNS & LEDGER ======================
router.get("/return-management", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM returns ORDER BY created_at DESC");
  res.json(rows);
});

router.get("/finance-ledger", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM ledger ORDER BY date DESC");
  res.json(rows);
});

// ====================== REPORTS ======================
router.get("/reports", async (req, res) => {
  res.json({
    purchaseVsSales: [
      { month: "Jan", purchase: 120000, sales: 155000 },
      { month: "Feb", purchase: 80000, sales: 90000 },
    ],
    topItems: [
      { sku: "ITEM-001", name: "Widget A", qty: 320 },
      { sku: "ITEM-002", name: "Widget B", qty: 270 },
    ],
  });
});

// ====================== PRODUCTS MANAGEMENT ======================
router.get("/products", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, sku, name, qty, reorder_level FROM products ORDER BY name ASC"
  );
  res.json(rows);
});

router.post("/products", async (req, res) => {
  try {
    const { sku, name, qty, reorder_level } = req.body;
    if (!sku || !name) return res.status(400).json({ error: "sku and name are required" });
    const q = Number.isFinite(Number(qty)) ? Number(qty) : 0;
    const rl = Number.isFinite(Number(reorder_level)) ? Number(reorder_level) : 10;
    await pool.query(
      "INSERT INTO products (sku, name, qty, reorder_level) VALUES (?, ?, ?, ?)",
      [sku, name, q, rl]
    );
    res.json({ ok: true });
  } catch (e) {
    if (e && e.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: "SKU already exists" });
    }
    console.error("Create product error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

// ====================== USER MANAGEMENT (GENERIC) ======================
router.post("/user-management/create", async (req, res) => {
  const { fullName, email, role } = req.body;
  if (!["manager", "staff", "supplier", "customer"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }
  const [exists] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
  if (exists.length) return res.status(409).json({ error: "Email exists" });
  const [result] = await pool.query(
    "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, '', ?)",
    [fullName, email, role]
  );
  res.json({ id: result.insertId });
});

// ====================== STAFF MANAGEMENT (NEW) ======================

// 🟢 Get all staff
router.get("/staff", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, full_name AS name, email, role, designation, created_at FROM users WHERE role='staff' ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Fetch staff error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🟢 Add new staff (from Manager dashboard)
router.post("/add-staff", async (req, res) => {
  try {
    const { name, email, password, designation } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ error: "Name, email, and password are required" });

    const [existing] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (existing.length > 0)
      return res.status(400).json({ error: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);

    const creatorId = req.user?.id || null;

    const [result] = await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role, designation, created_by) VALUES (?, ?, ?, 'staff', ?, ?)",
      [name, email, hash, designation || "", creatorId]
    );

    try {
      await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Added staff #${result.insertId}`]);
    } catch (_) {}
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error("Add staff error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ====================== SUPPLIER MANAGEMENT ======================
router.get("/suppliers", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.full_name AS name, u.email, s.company, s.gst, s.bank_account, u.created_at
         FROM users u
    LEFT JOIN suppliers s ON s.user_id = u.id
        WHERE u.role='supplier'
     ORDER BY u.created_at DESC`
    );
    res.json(rows);
  } catch (e) {
    console.error("List suppliers error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/add-supplier", async (req, res) => {
  try {
    const { name, email, password, company, gst, bankAccount } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }
    const [exists] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (exists.length) return res.status(409).json({ error: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [userRes] = await conn.query(
        "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'supplier')",
        [name, email, hash]
      );
      const userId = userRes.insertId;
      await conn.query(
        "INSERT INTO suppliers (user_id, company, gst, bank_account) VALUES (?, ?, ?, ?)",
        [userId, company || null, gst || null, bankAccount || null]
      );
      await conn.commit();
      try {
        await pool.query("INSERT INTO activity_log (actor_id, action) VALUES (?, ?)", [req.user.id, `Added supplier #${userId}`]);
      } catch (_) {}
      res.json({ success: true, id: userId });
    } catch (txe) {
      await conn.rollback();
      throw txe;
    } finally {
      conn.release();
    }
  } catch (e) {
    console.error("Add supplier error:", e);
    res.status(500).json({ error: "Server error" });
  }
});
export default router;
