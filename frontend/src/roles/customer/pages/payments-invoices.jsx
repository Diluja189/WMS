import React, { useEffect, useState } from "react";
import { CreditCard, Download, CheckCircle, Clock, IndianRupee, Wallet } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PaymentsInvoices() {
  const { token } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/customer/payments-invoices`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setInvoices(Array.isArray(data) ? data : []);
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setInvoices([]);
      }
    };
    if (token) load();
  }, [token]);

  return (
    <div style={{ minHeight: "100vh", width: "100%", background: "linear-gradient(135deg, #dbeafe, #e0f2fe, #f0f9ff)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Poppins, sans-serif" }}>
      <div className="card shadow-lg border-0 p-4 w-100" style={{ maxWidth: "900px", borderRadius: "18px", background: "white" }}>
        <div className="d-flex align-items-center mb-4">
          <CreditCard size={36} className="text-primary me-2" />
          <h3 className="fw-bold mb-0 text-primary">Payments & Invoices</h3>
        </div>

        {err && <div className="alert alert-warning">{err}</div>}
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead style={{ background: "linear-gradient(90deg, #93c5fd, #60a5fa)", color: "white" }}>
              <tr>
                <th>Invoice No</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(invoices) ? invoices : []).map((inv) => (
                <tr key={inv.id}>
                  <td className="fw-semibold">{inv.id}</td>
                  <td>{inv.date ? inv.date : (inv.created_at ? new Date(inv.created_at).toLocaleDateString() : '-')}</td>
                  <td className="text-success fw-semibold d-flex align-items-center">
                    <IndianRupee size={16} className="me-1 text-success" />
                    {inv.amount}
                  </td>
                  <td>
                    <span className={`badge d-flex align-items-center px-2 py-1 ${inv.status === 'PAID' || inv.status === 'Paid' ? 'bg-success' : 'bg-warning text-dark'}`} style={{ borderRadius: "10px", fontSize: "0.85rem", width: "fit-content" }}>
                      {inv.status === 'PAID' || inv.status === 'Paid' ? <CheckCircle className="me-1" size={16} /> : <Clock className="me-1" size={16} />}
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    {inv.status === 'PENDING' || inv.status === 'Pending' ? (
                      <button className="btn btn-primary btn-sm d-flex align-items-center gap-1" style={{ borderRadius: "10px", transition: "all 0.3s ease" }}>
                        <Wallet size={16} /> Pay Now
                      </button>
                    ) : (
                      <button className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1" style={{ borderRadius: "10px" }}>
                        <Download size={16} /> Download
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {(Array.isArray(invoices) ? invoices : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">No invoices</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

