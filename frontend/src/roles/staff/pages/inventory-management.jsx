import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function InventoryManagement() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/staff/inventory`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setItems(Array.isArray(data) ? data : []);
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setItems([]);
      }
    };
    if (token) load();
  }, [token]);

  return (
    <div className="container py-4">
      <h2>Inventory Management</h2>
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <div className="table-responsive mt-3">
        <table className="table table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Item Name</th>
              <th>SKU</th>
              <th>Stock</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(items) ? items : []).map((i) => (
              <tr key={i.id}>
                <td>{i.id}</td>
                <td>{i.name}</td>
                <td>{i.sku}</td>
                <td>{i.qty ?? i.stock}</td>
                <td>{i.category || '-'}</td>
              </tr>
            ))}
            {(Array.isArray(items) ? items : []).length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted py-3">No items</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

