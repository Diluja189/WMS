import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ActivityLog() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/staff/activity-log`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
        setRows(Array.isArray(data) ? data : []);
        setErr("");
      } catch (e) {
        setErr(String(e.message || e));
        setRows([]);
      }
    };
    if (token) load();
  }, [token]);

  return (
    <div className="container py-4">
      <h2>Activity Log</h2>
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <div className="table-responsive mt-3">
        <table className="table table-hover mt-2">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Action</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(rows) ? rows : []).map((log) => (
              <tr key={log.id}>
                <td>{log.id}</td>
                <td>{log.action || log.event || log.description}</td>
                <td>{new Date(log.created_at || log.date || Date.now()).toLocaleString()}</td>
              </tr>
            ))}
            {(Array.isArray(rows) ? rows : []).length === 0 && (
              <tr>
                <td colSpan="3" className="text-center text-muted py-3">No activity</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

