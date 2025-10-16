import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "./api.js";
import { useAuth } from "./AuthContext.jsx";
import { Warehouse, ShieldCheck, Mail, Lock } from "lucide-react";

export default function Login() {
  const nav = useNavigate();
  const { login } = useAuth();

  // Default values for Manager
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      // Call backend API
      const { user, token } = await api("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      // Save in context and navigate
      login(user, token);

      // Force navigation to Manager Dashboard
      if (user.role === "manager") {
        nav("/manager");
      } else {
        nav(`/${user.role}`);
      }
    } catch (e) {
      console.error("Login error:", e);
      setErr(e.message || "Login failed");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100" style={{
      background: "linear-gradient(135deg, #0ea5e9 0%, #f8fafc 40%, #1e293b10 100%)",
    }}>
      <div className="card shadow-lg border-0" style={{ width: 460, borderRadius: 16 }}>
        <div className="p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 44, height: 44, background: "linear-gradient(135deg, #0ea5e9, #38bdf8)" }}>
              <Warehouse size={24} color="#fff" />
            </div>
            <div>
              <div className="fw-bold" style={{ fontSize: 18, letterSpacing: 0.3 }}>Warehouse Management</div>
              <div className="text-muted" style={{ fontSize: 12 }}>Secure Portal</div>
            </div>
          </div>

          <h4 className="fw-bold text-center mb-1" style={{ color: "#0f172a" }}>Welcome back</h4>
          <div className="text-muted text-center mb-4" style={{ fontSize: 13 }}>Sign in to continue</div>

          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><Mail size={16} /></span>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white"><Lock size={16} /></span>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
              </div>
            </div>

            <button type="submit" className="btn w-100 d-flex align-items-center justify-content-center" style={{ background: "linear-gradient(90deg, #0ea5e9, #0284c7)", border: 0, borderRadius: 10 }}>
              <ShieldCheck size={18} className="me-2" />
              Login
            </button>
          </form>

          {/* Removed self-register hint from login */}
        </div>
      </div>
    </div>
  );
}





