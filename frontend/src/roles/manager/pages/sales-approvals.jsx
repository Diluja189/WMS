import React, { useEffect, useState } from "react";
import { ShoppingCart, CheckCircle, XCircle } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function SalesApprovals() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/sales-approvals`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
      setRows(Array.isArray(data) ? data : []);
      setErr("");
    } catch (e) {
      setErr(String(e.message || e));
      setRows([]);
    }
  };

  const approve = async (id) => {
    try {
      const res = await fetch(`${API_URL}/manager/sales-approvals/${id}/approve`, { method: "POST", headers: { Authorization: `Bearer ${token}` } });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      await load();
    } catch (e) {
      alert(String(e.message || e));
    }
  };

  const reject = async (id) => {
    alert("Reject not implemented in backend");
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
          <ShoppingCart size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Sales Approvals</h2>
        </div>
        <p className="text-secondary mb-4">Review and approve or reject new customer sales orders.</p>

        {err && <div className="alert alert-warning">{err}</div>}

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)", color: "white" }}>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((s) => (
                <tr key={s.id}>
                  <td className="fw-semibold">{s.id}</td>
                  <td>{s.customer || s.customer_name || '-'}</td>
                  <td>{s.total || s.amount || '-'}</td>
                  <td>
                    <span className={`badge px-3 py-2 shadow-sm ${s.status === 'APPROVED' || s.status === 'Approved' ? 'bg-success' : s.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'}`} style={{ fontSize: "0.9rem" }}>
                      {s.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-outline-success btn-sm me-2 shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }} onClick={() => approve(s.id)}>
                      <CheckCircle size={17} className="me-1" />
                      Approve
                    </button>
                    <button className="btn btn-outline-danger btn-sm shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }} onClick={() => reject(s.id)}>
                      <XCircle size={17} className="me-1" />
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">No pending sales</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

