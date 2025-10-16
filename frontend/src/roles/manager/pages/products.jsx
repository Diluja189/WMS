import React, { useEffect, useState } from "react";
import { Package } from "lucide-react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function Products() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ sku: "", name: "", qty: "", reorder_level: "10" });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setItems(data);
    } catch (e) {
      console.error("Load products error", e);
      alert("Failed to load products");
    }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/manager/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          sku: form.sku.trim(),
          name: form.name.trim(),
          qty: Number(form.qty || 0),
          reorder_level: Number(form.reorder_level || 10),
        }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || "Failed to create");
      setForm({ sku: "", name: "", qty: "", reorder_level: "10" });
      await load();
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center mb-3">
        <Package size={28} className="me-2 text-primary" />
        <h3 className="mb-0">Products</h3>
      </div>

      <form className="row g-3 mb-4" onSubmit={submit}>
        <div className="col-md-3">
          <label className="form-label">SKU</label>
          <input className="form-control" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Name</label>
          <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="col-md-2">
          <label className="form-label">Qty</label>
          <input type="number" className="form-control" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
        </div>
        <div className="col-md-2">
          <label className="form-label">Reorder Level</label>
          <input type="number" className="form-control" value={form.reorder_level} onChange={(e) => setForm({ ...form, reorder_level: e.target.value })} />
        </div>
        <div className="col-md-1 d-flex align-items-end">
          <button disabled={loading} className="btn btn-primary w-100">{loading ? "..." : "Add"}</button>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>SKU</th>
              <th>Name</th>
              <th>Qty</th>
              <th>Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id}>
                <td>{it.id}</td>
                <td>{it.sku}</td>
                <td>{it.name}</td>
                <td>{it.qty}</td>
                <td>{it.reorder_level}</td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted py-3">No products</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
