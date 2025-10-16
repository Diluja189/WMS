import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

const router = Router();

/* 🔸 REGISTER — only Supplier or Customer can self-register */
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, password, role } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }
    // Only customers can self-register. Suppliers must be added by a Manager.
    if (role && role !== "customer") {
      return res.status(400).json({ error: "Only customer can self-register" });
    }

    const [rows] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (rows.length) return res.status(409).json({ error: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [fullName, email, hash, "customer"]
    );

    const user = { id: result.insertId, role: 'customer', name: fullName, email };
    const token = jwt.sign(user, process.env.JWT_SECRET || "devsecret", {
      expiresIn: "7d",
    });

    res.json({ user, token });
  } catch (e) {
    console.error("Register error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

/* 🔸 LOGIN — works for all roles */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Missing credentials" });

    const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
    if (!rows.length)
      return res.status(401).json({ error: "Invalid email or password" });

    const userRow = rows[0];
    const ok = await bcrypt.compare(password, userRow.password_hash || "");
    if (!ok) return res.status(401).json({ error: "Invalid email or password" });

    const user = {
      id: userRow.id,
      role: userRow.role,
      name: userRow.full_name,
      email: userRow.email,
    };

    const token = jwt.sign(user, process.env.JWT_SECRET || "devsecret", {
      expiresIn: "7d",
    });

    res.json({ user, token });
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

// ===================== Manager setup =====================
router.get("/manager-exists", async (req, res) => {
  try {
    const [[{ cnt = 0 }]] = await pool.query("SELECT COUNT(*) AS cnt FROM users WHERE role='manager'");
    res.json({ exists: cnt > 0 });
  } catch (e) {
    console.error("manager-exists error:", e);
    res.status(500).json({ exists: true });
  }
});

router.post("/register-manager", async (req, res) => {
  try {
    const { fullName, email, password } = req.body || {};
    if (!fullName || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }
    const [[{ cnt = 0 }]] = await pool.query("SELECT COUNT(*) AS cnt FROM users WHERE role='manager'");
    if (cnt > 0) return res.status(409).json({ error: "Manager already exists" });

    const [exists] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (exists.length) return res.status(409).json({ error: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'manager')",
      [fullName, email, hash]
    );
    const user = { id: result.insertId, role: 'manager', name: fullName, email };
    const token = jwt.sign(user, process.env.JWT_SECRET || "devsecret", { expiresIn: "7d" });
    res.json({ user, token });
  } catch (e) {
    console.error("Register manager error:", e);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
