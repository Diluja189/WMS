import React, { useEffect, useState } from "react";
import { Package, FileText, CheckCircle, Clock, Truck, ShoppingBag } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function MyOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/customer/my-orders`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setOrders(Array.isArray(data) ? data : []);
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setOrders([]);
      }
    };
    if (token) load();
  }, [token]);

  const getStatusIcon = (status) => {
    switch (status) {
      case "DELIVERED":
      case "Delivered":
        return <CheckCircle className="text-success me-1" size={18} />;
      case "PENDING":
      case "Pending":
        return <Clock className="text-warning me-1" size={18} />;
      case "SHIPPED":
      case "Shipped":
        return <Truck className="text-info me-1" size={18} />;
      default:
        return <Package className="text-secondary me-1" size={18} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", width: "100%", background: "linear-gradient(135deg, #dbeafe, #e0f2fe, #f0f9ff)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Poppins, sans-serif" }}>
      <div className="card shadow-lg border-0 p-4 w-100" style={{ maxWidth: "800px", borderRadius: "18px", background: "white" }}>
        <div className="d-flex align-items-center mb-4">
          <ShoppingBag size={36} className="text-primary me-2" />
          <h3 className="fw-bold mb-0 text-primary">My Orders</h3>
        </div>

        {err && <div className="alert alert-warning">{err}</div>}
        <div className="table-responsive">
          <table className="table align-middle table-hover mb-0">
            <thead style={{ background: "linear-gradient(90deg, #93c5fd, #60a5fa)", color: "white" }}>
              <tr>
                <th scope="col">Order ID</th>
                <th scope="col">Date</th>
                <th scope="col">Amount</th>
                <th scope="col">Status</th>
                <th scope="col">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(orders) ? orders : []).map((o) => (
                <tr key={o.id}>
                  <td className="fw-semibold">{o.id}</td>
                  <td>{o.created_at ? new Date(o.created_at).toLocaleDateString() : (o.date || "-")}</td>
                  <td className="text-success fw-semibold">{o.total || o.amount || '-'}</td>
                  <td>
                    <span className={`badge d-flex align-items-center px-2 py-1 ${o.status === 'DELIVERED' || o.status === 'Delivered' ? 'bg-success' : o.status === 'PENDING' || o.status === 'Pending' ? 'bg-warning text-dark' : 'bg-info'}`} style={{ borderRadius: "10px", fontSize: "0.85rem", width: "fit-content" }}>
                      {getStatusIcon(o.status)} {o.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1" style={{ borderRadius: "10px", transition: "all 0.3s ease" }}>
                      <FileText size={16} /> View
                    </button>
                  </td>
                </tr>
              ))}
              {(Array.isArray(orders) ? orders : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">No orders</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

