import React, { useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ReceiveQcGoods() {
  const { token } = useAuth();
  const [form, setForm] = useState({ poId: "", receivedQty: "", damagedQty: "", qcStatus: "PENDING" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/staff/receive-qc-goods`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          receivedQty: Number(form.receivedQty || 0),
          damagedQty: Number(form.damagedQty || 0),
        }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("QC report submitted.");
      setForm({ poId: "", receivedQty: "", damagedQty: "", qcStatus: "PENDING" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>Receive & QC Goods</h2>
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <form className="mt-4" onSubmit={submit}>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">PO ID</label>
            <input
              className="form-control"
              value={form.poId}
              onChange={(e) => setForm({ ...form, poId: e.target.value })}
              placeholder="e.g., PO-1001"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Received Qty</label>
            <input
              type="number"
              className="form-control"
              value={form.receivedQty}
              onChange={(e) => setForm({ ...form, receivedQty: e.target.value })}
              min="0"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Damaged Qty</label>
            <input
              type="number"
              className="form-control"
              value={form.damagedQty}
              onChange={(e) => setForm({ ...form, damagedQty: e.target.value })}
              min="0"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">QC Status</label>
            <select
              className="form-select"
              value={form.qcStatus}
              onChange={(e) => setForm({ ...form, qcStatus: e.target.value })}
            >
              <option value="PENDING">PENDING</option>
              <option value="PASSED">PASSED</option>
              <option value="FAILED">FAILED</option>
            </select>
          </div>
        </div>
        <button className="btn btn-success mt-3">Submit QC</button>
      </form>
    </div>
  );
}

