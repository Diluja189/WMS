import { Router } from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import { pool } from "../db.js";

const router = Router();
router.use(authRequired, requireRole("staff"));

router.get("/dashboard", async (req, res) => {
  const [[{ low_stock = 0 }]] = await pool.query("SELECT COUNT(*) AS low_stock FROM products WHERE qty <= reorder_level");
  const [[{ pending_approvals = 0 }]] = await pool.query("SELECT COUNT(*) AS pending_approvals FROM purchase_requests WHERE status='PENDING'");
  res.json({ low_stock, pending_approvals });
});

router.post("/create-purchase-request", async (req, res) => {
  const { supplierId, itemId, qty, remarks } = req.body;
  try {
    // Try with created_by if column exists
    try {
      await pool.query(
        "INSERT INTO purchase_requests (supplier_id, item_id, qty, created_by, remarks, status) VALUES (?, ?, ?, ?, ?, 'PENDING')",
        [supplierId, itemId, qty, req.user.id, remarks || ""]
      );
    } catch (e) {
      if (e && e.code === 'ER_BAD_FIELD_ERROR') {
        await pool.query(
          "INSERT INTO purchase_requests (supplier_id, item_id, qty, remarks, status) VALUES (?, ?, ?, ?, 'PENDING')",
          [supplierId, itemId, qty, remarks || ""]
        );
      } else {
        throw e;
      }
    }
    // Log activity for staff
    try {
      await pool.query(
        "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
        [req.user.id, `Created purchase request for item ${itemId} (qty ${qty})`]
      );
    } catch (_) {}
    res.json({ ok: true });
  } catch (err) {
    console.error("Create PR error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/receive-qc-goods", async (req, res) => {
  const { poId, receivedQty, damagedQty, qcStatus } = req.body;
  await pool.query(
    "INSERT INTO qc_reports (po_id, received_qty, damaged_qty, status) VALUES (?, ?, ?, ?)",
    [poId, receivedQty, damagedQty || 0, qcStatus || "PENDING"]
  );
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Submitted QC for PO ${poId} (recv ${receivedQty}, dmg ${damagedQty || 0})`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.get("/inventory", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM products ORDER BY name ASC");
  res.json(rows);
});

// List suppliers for selection in PR form
router.get("/suppliers", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT u.id AS id,
            COALESCE(s.company, u.full_name) AS company,
            s.gst, s.bank_account
       FROM users u
  LEFT JOIN suppliers s ON s.user_id = u.id
      WHERE u.role='supplier'
   ORDER BY company ASC`
  );
  res.json(rows);
});

// List purchase requests for the staff (shows all if created_by not present)
router.get("/purchase-requests", async (req, res) => {
  try {
    // Prefer filtering by created_by if column exists
    const sqlWithCreator = `SELECT pr.id, pr.qty, pr.status, pr.created_at, pr.remarks,
                                   p.name AS item_name, p.sku AS item_sku,
                                   s.company AS supplier_company
                              FROM purchase_requests pr
                              LEFT JOIN products p ON p.id = pr.item_id
                              LEFT JOIN suppliers s ON s.user_id = pr.supplier_id
                             WHERE pr.created_by = ?
                             ORDER BY pr.created_at DESC`;
    const [rows] = await pool.query(sqlWithCreator, [req.user.id]);
    res.json(rows);
  } catch (e) {
    // Fallback: created_by might not exist
    if (e && e.code === 'ER_BAD_FIELD_ERROR') {
      const [rows] = await pool.query(
        `SELECT pr.id, pr.qty, pr.status, pr.created_at, pr.remarks,
                p.name AS item_name, p.sku AS item_sku,
                s.company AS supplier_company
           FROM purchase_requests pr
           LEFT JOIN products p ON p.id = pr.item_id
           LEFT JOIN suppliers s ON s.user_id = pr.supplier_id
          ORDER BY pr.created_at DESC`
      );
      return res.json(rows);
    }
    console.error("List PRs error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete a purchase request (staff can delete own; fallback to pending-only if creator column missing)
router.delete("/purchase-requests/:id", async (req, res) => {
  const { id } = req.params;
  try {
    // Prefer enforcing ownership via created_by
    try {
      const [ret] = await pool.query(
        "DELETE FROM purchase_requests WHERE id=? AND created_by=? AND status='PENDING'",
        [id, req.user.id]
      );
      return res.json({ ok: true, deleted: ret.affectedRows });
    } catch (e) {
      if (e && e.code === 'ER_BAD_FIELD_ERROR') {
        // Schema without created_by: only allow deleting pending requests
        const [ret] = await pool.query(
          "DELETE FROM purchase_requests WHERE id=? AND status='PENDING'",
          [id]
        );
        return res.json({ ok: true, deleted: ret.affectedRows });
      }
      throw e;
    }
  } catch (err) {
    console.error("Delete PR error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/packing-dispatch", async (req, res) => {
  const { orderId, docketNo } = req.body;
  await pool.query("UPDATE sales_orders SET docket_no=?, status='READY_TO_DISPATCH' WHERE id=?", [docketNo, orderId]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Marked SO ${orderId} ready to dispatch (docket ${docketNo})`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.post("/expense-entry", async (req, res) => {
  const { head, amount, note } = req.body;
  await pool.query("INSERT INTO expenses (head, amount, note, status) VALUES (?, ?, ?, 'PENDING')", [head, amount, note || ""]);
  try {
    await pool.query(
      "INSERT INTO activity_log (actor_id, action) VALUES (?, ?)",
      [req.user.id, `Submitted expense '${head}' amount ${amount}`]
    );
  } catch (_) {}
  res.json({ ok: true });
});

router.get("/ledger-view", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM expenses ORDER BY created_at DESC");
  res.json(rows);
});

router.get("/activity-log", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM activity_log ORDER BY created_at DESC");
  res.json(rows);
});

export default router;
