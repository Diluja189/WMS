import React, { useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PlaceOrder() {
  const { token } = useAuth();
  const [form, setForm] = useState({ address: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/customer/place-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ address: form.address, items: [] }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg(`Order placed. ID: ${out.orderId}`);
      setForm({ address: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>Place a New Order</h2>
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <form className="mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Delivery Address</label>
          <textarea className="form-control" rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
        </div>
        <button className="btn btn-primary">Submit Order</button>
      </form>
    </div>
  );
}

