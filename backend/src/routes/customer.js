import { Router } from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import { pool } from "../db.js";

const router = Router();
router.use(authRequired, requireRole("customer"));

router.get("/my-orders", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM sales_orders WHERE customer_id=? ORDER BY created_at DESC", [req.user.id]);
  res.json(rows);
});

router.post("/place-order", async (req, res) => {
  const { items, address } = req.body;
  const [result] = await pool.query("INSERT INTO sales_orders (customer_id, status, ship_address) VALUES (?, 'PENDING', ?)", [req.user.id, address || ""]);
  res.json({ orderId: result.insertId });
});

router.get("/payments-invoices", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM invoices WHERE customer_id=? ORDER BY created_at DESC", [req.user.id]);
  res.json(rows);
});

router.post("/return-credit-note", async (req, res) => {
  const { orderId, reason } = req.body;
  await pool.query("INSERT INTO returns (order_id, reason, status) VALUES (?, ?, 'PENDING')", [orderId, reason || ""]);
  res.json({ ok: true });
});

router.post("/feedback", async (req, res) => {
  const { message } = req.body;
  await pool.query("INSERT INTO feedback (customer_id, message) VALUES (?, ?)", [req.user.id, message || ""]);
  res.json({ ok: true });
});

router.post("/profile-settings", async (req, res) => {
  const { company, phone } = req.body;
  await pool.query("UPDATE customers SET company=?, phone=? WHERE user_id=?", [company, phone, req.user.id]);
  res.json({ ok: true });
});

export default router;
