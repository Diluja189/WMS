import React, { useState } from "react";
import { RotateCcw, ClipboardList, CheckCircle, Clock, FileText, AlertTriangle, Send } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ReturnCreditNote() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ orderId: "", reason: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/customer/return-credit-note`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ orderId: form.orderId, reason: form.reason }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Return request submitted successfully.");
      setForm({ orderId: "", reason: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div style={{ minHeight: "100vh", width: "100%", background: "linear-gradient(135deg, #dbeafe, #e0f2fe, #f0f9ff)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Poppins, sans-serif", padding: "40px 10px" }}>
      <div className="card shadow-lg border-0 p-4 w-100" style={{ maxWidth: "900px", borderRadius: "18px", background: "white" }}>
        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-warning">{err}</div>}
        <div className="d-flex align-items-center mb-4">
          <RotateCcw size={36} className="text-primary me-2" />
          <h3 className="fw-bold mb-0 text-primary">Return & Credit Note</h3>
        </div>

        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead style={{ background: "linear-gradient(90deg, #93c5fd, #60a5fa)", color: "white" }}>
              <tr>
                <th>Return ID</th>
                <th>Order ID</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((r) => (
                <tr key={r.id}>
                  <td className="fw-semibold">{r.id}</td>
                  <td>{r.order || r.order_id}</td>
                  <td>{r.reason}</td>
                  <td>
                    <span className={`badge d-flex align-items-center px-2 py-1 ${r.status === 'APPROVED' || r.status === 'Approved' ? 'bg-success' : 'bg-warning text-dark'}`} style={{ borderRadius: "10px", fontSize: "0.85rem", width: "fit-content" }}>
                      {r.status === 'APPROVED' || r.status === 'Approved' ? (<CheckCircle size={16} className="me-1" />) : (<Clock size={16} className="me-1" />)}
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">No returns</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5">
          <div className="d-flex align-items-center mb-3">
            <ClipboardList size={24} className="text-danger me-2" />
            <h5 className="fw-bold mb-0 text-danger">Submit a New Return</h5>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                <FileText size={16} className="me-2 text-primary" />
                Order ID
              </label>
              <input className="form-control shadow-sm" placeholder="e.g., 1024" value={form.orderId} onChange={(e) => setForm({ ...form, orderId: e.target.value })} required style={{ borderRadius: "10px" }} />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                <AlertTriangle size={16} className="me-2 text-warning" />
                Reason
              </label>
              <textarea className="form-control shadow-sm" rows="3" placeholder="Describe the issue..." value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} required style={{ borderRadius: "10px" }} />
            </div>

            <button type="submit" className="btn btn-danger d-flex align-items-center justify-content-center gap-2 w-100 fw-semibold" style={{ borderRadius: "10px", padding: "10px 0", transition: "all 0.3s ease" }}>
              <Send size={18} /> Submit Return
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

