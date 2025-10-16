import React, { useState, useEffect } from "react";
import { RefreshCcw, PackageCheck } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ReturnReplacement() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ productId: "", qty: "", reason: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // No GET endpoint provided for returns list; keeping empty table.

  useEffect(() => {
    document.body.style.background = "linear-gradient(135deg, #cceeff 0%, #f7faff 50%, #e3f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    return () => { document.body.style.background = ""; };
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/supplier/return-replacement`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ productId: Number(form.productId), qty: Number(form.qty), reason: form.reason || "" }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Replacement request submitted.");
      setForm({ productId: "", qty: "", reason: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "1000px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-warning">{err}</div>}
        <div className="d-flex align-items-center mb-3">
          <RefreshCcw size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Return & Replacement</h2>
        </div>
        <p className="text-secondary mb-4">Handle damaged or returned goods reported by the warehouse.</p>

        <div className="table-responsive mb-4">
          <table className="table table-hover align-middle">
            <thead style={{ background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)", color: "white" }}>
              <tr>
                <th>Return ID</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="text-center">Replace</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((r) => (
                <tr key={r.id}>
                  <td className="fw-semibold">{r.id}</td>
                  <td>{r.product || r.product_name || r.product_id}</td>
                  <td>{r.qty}</td>
                  <td>{r.reason}</td>
                  <td><span className="badge bg-warning text-dark px-3 py-2 shadow-sm">{r.status || 'Pending'}</span></td>
                  <td className="text-center">
                    <button className="btn btn-success btn-sm shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }}>
                      <PackageCheck size={16} className="me-1" />
                      Confirm Replacement
                    </button>
                  </td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-3">No returns</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-3 rounded-3 border bg-light">
          <h5 className="fw-bold mb-3 text-primary">Add New Replacement Entry</h5>
          <form className="row g-3" onSubmit={submit}>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Product ID</label>
              <input className="form-control" value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} placeholder="e.g., 12" required />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Quantity</label>
              <input type="number" className="form-control" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} placeholder="Qty" required />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Reason</label>
              <input className="form-control" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Reason for return" />
            </div>
            <div className="col-12 text-end">
              <button type="submit" className="btn btn-primary px-4 shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }}>Submit</button>
            </div>
          </form>
        </div>

        <div className="text-center text-muted mt-4">
          <small>© 2025 Warehouse Supplier Portal</small>
        </div>
      </div>
    </div>
  );
}

