import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { pool } from "../db.js";

dotenv.config();

async function main() {
  console.log("Seeding database...");

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('manager','staff','supplier','customer') NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      sku VARCHAR(64) UNIQUE,
      name VARCHAR(160),
      qty INT DEFAULT 0,
      reorder_level INT DEFAULT 10
    );
    CREATE TABLE IF NOT EXISTS purchase_requests (
      id INT AUTO_INCREMENT PRIMARY KEY,
      supplier_id INT,
      item_id INT,
      qty INT,
      remarks VARCHAR(255),
      status ENUM('PENDING','APPROVED','REJECTED') DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS qc_reports (
      id INT AUTO_INCREMENT PRIMARY KEY,
      po_id INT,
      received_qty INT,
      damaged_qty INT,
      status ENUM('PENDING','APPROVED','REJECTED') DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS sales_orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_id INT,
      status VARCHAR(40),
      ship_address VARCHAR(255),
      docket_no VARCHAR(64),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS expenses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      head VARCHAR(120),
      amount DECIMAL(12,2),
      note VARCHAR(255),
      status ENUM('PENDING','APPROVED') DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS returns (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT,
      reason VARCHAR(255),
      status VARCHAR(40) DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS ledger (
      id INT AUTO_INCREMENT PRIMARY KEY,
      date DATE,
      description VARCHAR(255),
      debit DECIMAL(12,2) DEFAULT 0,
      credit DECIMAL(12,2) DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS invoices (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_id INT,
      amount DECIMAL(12,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS activity_log (
      id INT AUTO_INCREMENT PRIMARY KEY,
      actor_id INT,
      action VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS purchase_orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      supplier_id INT,
      status VARCHAR(40) DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS supplier_dispatch (
      id INT AUTO_INCREMENT PRIMARY KEY,
      po_id INT,
      vehicle_no VARCHAR(40),
      invoice_no VARCHAR(40),
      eta DATETIME,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS supplier_returns (
      id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      qty INT,
      reason VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS supplier_payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      supplier_id INT,
      amount DECIMAL(12,2),
      status VARCHAR(40) DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS suppliers (
      user_id INT PRIMARY KEY,
      company VARCHAR(160),
      gst VARCHAR(64),
      bank_account VARCHAR(120)
    );
    CREATE TABLE IF NOT EXISTS customers (
      user_id INT PRIMARY KEY,
      company VARCHAR(160),
      phone VARCHAR(40)
    );
  `);

  const managerPass = await bcrypt.hash("manager123", 10);
  const staffPass = await bcrypt.hash("staff123", 10);
  const supplierPass = await bcrypt.hash("supplier123", 10);
  const customerPass = await bcrypt.hash("customer123", 10);

  const [existing] = await pool.query("SELECT COUNT(*) AS c FROM users");
  if (existing[0].c === 0) {
    await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?)",
      ["Manager One", "manager@wms.test", managerPass, "manager",
       "Staff One", "staff@wms.test", staffPass, "staff",
       "Supplier One", "supplier@wms.test", supplierPass, "supplier",
       "Customer One", "customer@wms.test", customerPass, "customer"]
    );
  }
  console.log("Seed complete.");
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
