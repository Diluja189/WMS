import React, { useState, useEffect } from "react";
import { Truck } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function DispatchEntry() {
  const { token } = useAuth();
  const [dispatch, setDispatch] = useState({ poId: "", vehicleNo: "", invoiceNo: "", eta: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleChange = (e) => {
    setDispatch({ ...dispatch, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/supplier/dispatch-entry`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(dispatch),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Dispatch details submitted successfully.");
      setDispatch({ poId: "", vehicleNo: "", invoiceNo: "", eta: "" });
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  useEffect(() => {
    document.body.style.background = "linear-gradient(135deg, #cceeff 0%, #f7faff 50%, #e3f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    return () => { document.body.style.background = ""; };
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "900px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        {msg && <div className="alert alert-success">{msg}</div>}
        {err && <div className="alert alert-warning">{err}</div>}
        <div className="d-flex align-items-center mb-3">
          <Truck size={34} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Dispatch Entry</h2>
        </div>
        <p className="text-secondary mb-4">Enter your dispatch details for approved Purchase Orders.</p>

        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label fw-semibold">PO ID</label>
            <input name="poId" className="form-control" value={dispatch.poId} onChange={handleChange} placeholder="PO-1001" required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Vehicle Number</label>
            <input name="vehicleNo" className="form-control" value={dispatch.vehicleNo} onChange={handleChange} placeholder="TN 58 AB 1234" required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Invoice Number</label>
            <input name="invoiceNo" className="form-control" value={dispatch.invoiceNo} onChange={handleChange} placeholder="INV-2025-01" required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Estimated Arrival (ETA)</label>
            <input type="datetime-local" name="eta" className="form-control" value={dispatch.eta} onChange={handleChange} required />
          </div>
          <div className="col-12 text-end">
            <button type="submit" className="btn btn-primary px-4 mt-3 shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }}>Submit Dispatch</button>
          </div>
        </form>

        <div className="text-center text-muted mt-4">
          <small>© 2025 Warehouse Supplier Portal</small>
        </div>
      </div>
    </div>
  );
}

