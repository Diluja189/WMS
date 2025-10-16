import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PurchaseRequests() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/staff/purchase-requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
      setErr("");
      setRows(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(String(e.message || e));
      setRows([]);
    }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const remove = async (id) => {
    if (!confirm("Delete this request? Only pending requests can be deleted.")) return;
    try {
      const res = await fetch(`${API_URL}/staff/purchase-requests/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      await load();
    } catch (e) {
      alert(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>My Purchase Requests</h2>
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <div className="table-responsive mt-3">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Supplier</th>
              <th>Qty</th>
              <th>Status</th>
              <th>Created</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(rows) ? rows : []).map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.item_name || r.item_sku}</td>
                <td>{r.supplier_company || '-'}</td>
                <td>{r.qty}</td>
                <td>
                  <span className={`badge ${r.status === 'APPROVED' ? 'bg-success' : r.status === 'REJECTED' ? 'bg-danger' : 'bg-warning text-dark'}`}>{r.status}</span>
                </td>
                <td>{new Date(r.created_at).toLocaleString()}</td>
                <td className="text-center">
                  {r.status === 'PENDING' && (
                    <button className="btn btn-sm btn-outline-danger" onClick={() => remove(r.id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
            {(Array.isArray(rows) ? rows : []).length === 0 && (
              <tr>
                <td colSpan="7" className="text-center text-muted py-3">No requests</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
