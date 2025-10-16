import React, { useEffect, useState } from "react";
import { FileText, ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function FinanceLedger() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/finance-ledger`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
      setRows(Array.isArray(data) ? data : []);
      setErr("");
    } catch (e) {
      setErr(String(e.message || e));
      setRows([]);
    }
  };

  useEffect(() => {
    document.body.style.background = "linear-gradient(135deg, #dff3ff 0%, #f7fbff 50%, #e4f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    return () => { document.body.style.background = ""; };
  }, []);

  useEffect(() => { if (token) load(); }, [token]);

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "950px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        <div className="d-flex align-items-center mb-3">
          <FileText size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Finance Ledger</h2>
        </div>
        <p className="text-secondary mb-4">Track all debit and credit transactions in your financial ledger.</p>

        {err && <div className="alert alert-warning">{err}</div>}

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)", color: "white" }}>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Description</th>
                <th>Debit</th>
                <th>Credit</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((l) => (
                <tr key={l.id}>
                  <td className="fw-semibold">{l.id}</td>
                  <td>{l.date ? new Date(l.date).toLocaleDateString() : (l.created_at ? new Date(l.created_at).toLocaleDateString() : "-")}</td>
                  <td>{l.desc || l.description}</td>
                  <td className={`fw-semibold ${Number(l.debit) > 0 ? "text-danger" : "text-muted"}`}>
                    {Number(l.debit) > 0 && <ArrowDownCircle size={16} className="me-1 text-danger" />}
                    {l.debit}
                  </td>
                  <td className={`fw-semibold ${Number(l.credit) > 0 ? "text-success" : "text-muted"}`}>
                    {Number(l.credit) > 0 && <ArrowUpCircle size={16} className="me-1 text-success" />}
                    {l.credit}
                  </td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">No transactions</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

