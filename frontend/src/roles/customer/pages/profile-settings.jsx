import React, { useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ProfileSettings() {
  const { user, token } = useAuth();
  const [profile, setProfile] = useState({ company: "", phone: "", address: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const res = await fetch(`${API_URL}/customer/profile-settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ company: profile.company, phone: profile.phone }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setMsg("Profile updated successfully.");
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div className="container py-4">
      <h2>Profile Settings</h2>
      {msg && <div className="alert alert-success mt-3">{msg}</div>}
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <form className="mt-3" onSubmit={handleSave}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input name="name" value={user?.name || ""} className="form-control" disabled />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input name="email" value={user?.email || ""} className="form-control" disabled />
          </div>
          <div className="col-md-6">
            <label className="form-label">Company</label>
            <input name="company" value={profile.company} className="form-control" onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Phone</label>
            <input name="phone" value={profile.phone} className="form-control" onChange={handleChange} />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea name="address" value={profile.address} rows="3" className="form-control" onChange={handleChange} />
          </div>
        </div>
        <button className="btn btn-success mt-3">Save Changes</button>
      </form>
    </div>
  );
}

