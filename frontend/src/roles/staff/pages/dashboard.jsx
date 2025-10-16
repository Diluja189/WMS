import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ low_stock: 0, pending_approvals: 0 });
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/staff/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setStats({
          low_stock: Number(data?.low_stock || 0),
          pending_approvals: Number(data?.pending_approvals || 0),
        });
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setStats({ low_stock: 0, pending_approvals: 0 });
      }
    };
    if (token) load();
  }, [token]);

  return (
    <div className="container py-4">
      <h2>Staff Dashboard</h2>
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <div className="row g-3 mt-3">
        <div className="col-md-6">
          <div className="card border-warning">
            <div className="card-body">
              <h6 className="card-title text-warning mb-2">Low Stock Items</h6>
              <div className="display-6">{stats.low_stock}</div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-info">
            <div className="card-body">
              <h6 className="card-title text-info mb-2">Pending PR Approvals</h6>
              <div className="display-6">{stats.pending_approvals}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

