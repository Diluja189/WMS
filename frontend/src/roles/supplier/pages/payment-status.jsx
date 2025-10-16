import React, { useEffect, useState } from "react";
import { CreditCard, FileDown } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PaymentStatus() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/supplier/payment-status`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setRows(Array.isArray(data) ? data : []);
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setRows([]);
      }
    };
    if (token) load();
  }, [token]);

  useEffect(() => {
    document.body.style.background = "linear-gradient(135deg, #cceeff 0%, #f7faff 50%, #e3f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    return () => { document.body.style.background = ""; };
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "950px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        <div className="d-flex align-items-center mb-3">
          <CreditCard size={34} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Payment Status</h2>
        </div>
        <p className="text-secondary mb-4">Track payments received or pending for your delivered orders.</p>
        {err && <div className="alert alert-warning">{err}</div>}

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)", color: "white" }}>
              <tr>
                <th>Payment ID</th>
                <th>PO ID</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-center">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((p) => (
                <tr key={p.id}>
                  <td className="fw-semibold">{p.id}</td>
                  <td>{p.po_id || p.poId}</td>
                  <td>{p.amount}</td>
                  <td>
                    <span className={`badge px-3 py-2 shadow-sm ${p.status === 'PAID' || p.status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'}`} style={{ fontSize: "0.9rem" }}>
                      {p.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-outline-secondary btn-sm shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }}>
                      <FileDown size={16} className="me-1" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">No payments</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="text-center text-muted mt-4">
          <small>© 2025 Warehouse Supplier Portal</small>
        </div>
      </div>
    </div>
  );
}

