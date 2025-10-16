import React, { useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ExpenseEntry() {
  const { token } = useAuth();
  const [form, setForm] = useState({ head: "", amount: "", note: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/staff/expense-entry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          head: form.head,
          amount: Number(form.amount || 0),
          note: form.note || "",
        }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Expense recorded and pending approval.");
      setForm({ head: "", amount: "", note: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>Expense Entry</h2>
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <form className="mt-4" onSubmit={submit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Head</label>
            <input
              className="form-control"
              value={form.head}
              onChange={(e) => setForm({ ...form, head: e.target.value })}
              placeholder="e.g., Transport, Maintenance"
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Amount</label>
            <input
              type="number"
              className="form-control"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">Notes</label>
            <textarea
              className="form-control"
              rows="3"
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            ></textarea>
          </div>
        </div>
        <button className="btn btn-success mt-3">Add Expense</button>
      </form>
    </div>
  );
}

