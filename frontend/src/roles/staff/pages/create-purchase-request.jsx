import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function CreatePurchaseRequest() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ itemId: "", supplierId: "", qty: "", reason: "" });

  useEffect(() => {
    const load = async () => {
      try {
        const [pRes, sRes] = await Promise.all([
          fetch(`${API_URL}/staff/inventory`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${API_URL}/staff/suppliers`, { headers: { Authorization: `Bearer ${token}` } })
        ]);
        const p = await pRes.json();
        const s = await sRes.json();
        setProducts(p);
        setSuppliers(s);
      } catch (e) {
        console.error("Load lists error", e);
        alert("Failed to load products/suppliers");
      }
    };
    load();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/staff/create-purchase-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          supplierId: Number(form.supplierId),
          itemId: Number(form.itemId),
          qty: Number(form.qty),
          remarks: form.reason || ""
        })
      });
      if (!res.ok) throw new Error((await res.json()).error || "Request failed");
      alert("Purchase Request submitted!");
      setForm({ itemId: "", supplierId: "", qty: "", reason: "" });
    } catch (e) {
      alert(e.message || "Failed to submit request");
    }
  };

  return (
    <div className="container py-4">
      <h2>Create Purchase Request</h2>
      <form className="mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Product</label>
          <select
            className="form-select"
            value={form.itemId}
            onChange={(e) => setForm({ ...form, itemId: e.target.value })}
            required
          >
            <option value="">Select product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name || p.sku} {p.sku ? `(${p.sku})` : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Supplier</label>
          <select
            className="form-select"
            value={form.supplierId}
            onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
            required
          >
            <option value="">Select supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.company}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter quantity"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Reason / Purpose</label>
          <textarea
            className="form-control"
            rows="3"
            placeholder="Why do you need this item?"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
          ></textarea>
        </div>
        <button className="btn btn-primary">Submit Request</button>
      </form>
    </div>
  );
}
