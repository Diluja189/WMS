import { Router } from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import { pool } from "../db.js";

const router = Router();
router.use(authRequired, requireRole("supplier"));

router.get("/purchase-orders", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM purchase_orders WHERE supplier_id=? ORDER BY created_at DESC",
    [req.user.id]
  );
  res.json(rows);
});

router.post("/purchase-orders/:id/accept", async (req, res) => {
  const { id } = req.params;
  await pool.query("UPDATE purchase_orders SET status='ACCEPTED' WHERE id=?", [id]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Accepted purchase order #${id}`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.post("/dispatch-entry", async (req, res) => {
  const { poId, vehicleNo, invoiceNo, eta } = req.body;
  await pool.query("INSERT INTO supplier_dispatch (po_id, vehicle_no, invoice_no, eta) VALUES (?, ?, ?, ?)", [poId, vehicleNo, invoiceNo, eta]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Submitted dispatch for PO #${poId} (inv ${invoiceNo})`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.post("/return-replacement", async (req, res) => {
  const { productId, qty, reason } = req.body;
  await pool.query("INSERT INTO supplier_returns (product_id, qty, reason) VALUES (?, ?, ?)", [productId, qty, reason || ""]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Submitted replacement (product ${productId}, qty ${qty})`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.get("/payment-status", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM supplier_payments ORDER BY created_at DESC");
  res.json(rows);
});

router.post("/profile-documents", async (req, res) => {
  const { company, gst, bankAccount } = req.body;
  await pool.query("UPDATE suppliers SET company=?, gst=?, bank_account=? WHERE user_id=?", [company, gst, bankAccount, req.user.id]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Updated supplier profile`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

export default router;
