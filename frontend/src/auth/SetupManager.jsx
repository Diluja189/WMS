import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api.js";
import { useAuth } from "./AuthContext.jsx";
import { Warehouse, Mail, Lock, BadgeCheck, UserCog } from "lucide-react";

export default function SetupManager() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const { user, token } = await api("/auth/register-manager", {
        method: "POST",
        body: { fullName, email, password },
      });
      login(user, token);
      nav("/manager");
    } catch (e) {
      setErr(e.message || "Setup failed");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100" style={{
      background: "linear-gradient(135deg, #0ea5e933 0%, #f8fafc 40%, #1e293b10 100%)",
    }}>
      <div className="card shadow-lg border-0" style={{ width: 520, borderRadius: 16 }}>
        <div className="p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 44, height: 44, background: "linear-gradient(135deg, #0ea5e9, #38bdf8)" }}>
              <Warehouse size={24} color="#fff" />
            </div>
            <div>
              <div className="fw-bold" style={{ fontSize: 18, letterSpacing: 0.3 }}>Warehouse Management</div>
              <div className="text-muted" style={{ fontSize: 12 }}>Initial Manager Setup</div>
            </div>
          </div>

          <h4 className="fw-bold text-center mb-1" style={{ color: "#0f172a" }}>Create Manager</h4>
          <div className="text-muted text-center mb-4" style={{ fontSize: 13 }}>Only one manager can exist. If a manager already exists, this page will not work.</div>

          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><UserCog size={16} /></span>
                <input className="form-control" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name" required />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><Mail size={16} /></span>
                <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><Lock size={16} /></span>
                <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Choose a secure password" required minLength={4} />
              </div>
            </div>
            <button className="btn w-100 d-flex align-items-center justify-content-center" style={{ background: "linear-gradient(90deg, #0ea5e9, #0284c7)", border: 0, borderRadius: 10 }}>
              <BadgeCheck size={18} className="me-2" />
              Create Manager
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

