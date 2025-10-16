import React, { useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PackingDispatch() {
  const { token } = useAuth();
  const [form, setForm] = useState({ orderId: "", docketNo: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/staff/packing-dispatch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Dispatch updated successfully.");
      setForm({ orderId: "", docketNo: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>Packing & Dispatch</h2>
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <form className="mt-4" onSubmit={submit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Sales Order ID</label>
            <input
              className="form-control"
              value={form.orderId}
              onChange={(e) => setForm({ ...form, orderId: e.target.value })}
              placeholder="e.g., 1024"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Docket No.</label>
            <input
              className="form-control"
              value={form.docketNo}
              onChange={(e) => setForm({ ...form, docketNo: e.target.value })}
              placeholder="e.g., DKT-001"
              required
            />
          </div>
        </div>
        <button className="btn btn-primary mt-3">Mark Ready to Dispatch</button>
      </form>
    </div>
  );
}

