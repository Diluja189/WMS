import React, { useState, useEffect } from "react";
import { Building2, Upload } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ProfileDocuments() {
  const { token } = useAuth();
  const [form, setForm] = useState({ company: "", gst: "", bankAccount: "", address: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/supplier/profile-documents`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ company: form.company, gst: form.gst, bankAccount: form.bankAccount }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Profile updated successfully.");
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
          <Building2 size={34} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Profile & Documents</h2>
        </div>
        <p className="text-secondary mb-4">Update your company details, GST, and banking information.</p>

        <form className="row g-3" onSubmit={handleSave}>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Company Name</label>
            <input name="company" className="form-control" value={form.company} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">GST Number</label>
            <input name="gst" className="form-control" value={form.gst} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Bank Details</label>
            <input name="bankAccount" className="form-control" value={form.bankAccount} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Company Address</label>
            <input name="address" className="form-control" value={form.address} onChange={handleChange} />
          </div>
          <div className="col-md-12 mt-3">
            <label className="form-label fw-semibold">Upload Business Documents</label>
            <div className="input-group">
              <span className="input-group-text bg-primary text-white"><Upload size={18} /></span>
              <input type="file" className="form-control" multiple />
            </div>
          </div>
          <div className="col-12 text-end">
            <button type="submit" className="btn btn-success px-4 mt-4 shadow-sm" style={{ borderRadius: "20px", transition: "0.3s" }}>Save Details</button>
          </div>
        </form>

        <div className="text-center text-muted mt-4">
          <small>© 2025 Warehouse Supplier Portal</small>
        </div>
      </div>
    </div>
  );
}

