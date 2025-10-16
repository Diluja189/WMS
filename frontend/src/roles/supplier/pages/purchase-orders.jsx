import React, { useEffect, useState } from "react";
import { CheckCircle, XCircle, FileText } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PurchaseOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/supplier/purchase-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
      setOrders(Array.isArray(data) ? data : []);
      setErr("");
    } catch (e) {
      setErr(String(e.message || e));
      setOrders([]);
    }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const accept = async (id) => {
    try {
      const res = await fetch(`${API_URL}/supplier/purchase-orders/${id}/accept`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      await load();
    } catch (e) {
      alert(String(e.message || e));
    }
  };

  const reject = async (id) => {
    alert("Reject flow not implemented in backend");
  };

  useEffect(() => {
    document.body.classList.add("bg-gradient");
    document.body.style.backgroundImage = "linear-gradient(135deg, #cceeff, #f7faff, #e3f2fd)";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    document.body.style.minHeight = "100vh";
    return () => {
      document.body.removeAttribute("style");
      document.body.classList.remove("bg-gradient");
    };
  }, []);

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4 mx-auto" style={{ maxWidth: "1000px" }}>
        <div className="card-body p-4">
          <div className="d-flex align-items-center mb-3">
            <FileText size={34} className="me-2 text-primary" />
            <h2 className="fw-bold mb-0">Purchase Orders</h2>
          </div>
          <p className="text-secondary mb-4">Accept or reject new purchase orders from the warehouse manager.</p>

          {err && <div className="alert alert-warning">{err}</div>}

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-primary text-white">
                <tr>
                  <th>PO ID</th>
                  <th>Date</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {(Array.isArray(orders) ? orders : []).map((o) => (
                  <tr key={o.id}>
                    <td className="fw-semibold">{o.id}</td>
                    <td>{o.date ? o.date : (o.created_at ? new Date(o.created_at).toLocaleDateString() : "-")}</td>
                    <td>{o.item || o.item_name || o.product_name || o.item_id || '-'}</td>
                    <td>{o.qty}</td>
                    <td>
                      <span className={`badge rounded-pill px-3 py-2 ${o.status === 'ACCEPTED' ? 'bg-success' : o.status === 'REJECTED' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <button className="btn btn-success btn-sm me-2 rounded-pill" onClick={() => accept(o.id)}>
                        <CheckCircle size={17} className="me-1" />
                        Accept
                      </button>
                      <button className="btn btn-danger btn-sm rounded-pill" onClick={() => reject(o.id)}>
                        <XCircle size={17} className="me-1" />
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
                {(Array.isArray(orders) ? orders : []).length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted py-4">No purchase orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

