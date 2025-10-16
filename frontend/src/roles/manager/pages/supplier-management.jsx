import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function SupplierManagement() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    gst: "",
    bankAccount: ""
  });

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/suppliers`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      let data = [];
      try {
        data = await res.json();
      } catch (_) {
        data = [];
      }
      if (!res.ok) {
        throw new Error(data?.error || `Failed to load suppliers (status ${res.status})`);
      }
      setError("");
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Load suppliers error", e);
      setError(String(e.message || e));
      setItems([]);
    }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/manager/add-supplier`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || "Failed to add supplier");
      setShow(false);
      setForm({ name: "", email: "", password: "", company: "", gst: "", bankAccount: "" });
      await load();
      alert("Supplier added");
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "950px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className="d-flex align-items-center">
            <h2 className="fw-bold text-dark mb-0">Suppliers</h2>
          </div>
          <button className="btn btn-success" style={{ borderRadius: 20 }} onClick={() => setShow(true)}>
            Add Supplier
          </button>
        </div>

        {error && <div className="alert alert-warning">{error}</div>}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>GST</th>
                <th>Bank</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(items) ? items : []).map((s) => (
                <tr key={s.id}>
                  <td className="fw-semibold">{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.company || "-"}</td>
                  <td>{s.gst || "-"}</td>
                  <td>{s.bank_account || "-"}</td>
                </tr>
              ))}
              {(Array.isArray(items) ? items : []).length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-3">No suppliers</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {show && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header text-white" style={{ background: "linear-gradient(90deg, #198754 0%, #28a745 100%)" }}>
                <h5 className="modal-title fw-bold">Add Supplier</h5>
                <button className="btn-close btn-close-white" onClick={() => setShow(false)}></button>
              </div>
              <form onSubmit={submit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Company</label>
                    <input type="text" className="form-control" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">GST</label>
                    <input type="text" className="form-control" value={form.gst} onChange={(e) => setForm({ ...form, gst: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Bank Account</label>
                    <input type="text" className="form-control" value={form.bankAccount} onChange={(e) => setForm({ ...form, bankAccount: e.target.value })} />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShow(false)}>Cancel</button>
                  <button type="submit" className="btn btn-success">Save Supplier</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
