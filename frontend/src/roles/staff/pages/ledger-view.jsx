import React, { useEffect, useState } from "react";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function LedgerView() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/staff/ledger-view`, {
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
      <h2>Ledger View</h2>
      {err && <div className="alert alert-warning mt-3">{err}</div>}
      <div className="table-responsive mt-3">
        <table className="table table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Head</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(rows) ? rows : []).map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{new Date(l.created_at || l.date || Date.now()).toLocaleDateString()}</td>
                <td>{l.head || l.category}</td>
                <td>{l.amount}</td>
                <td>
                  <span className={`badge ${l.status === 'Approved' || l.status === 'APPROVED' ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {l.status}
                  </span>
                </td>
              </tr>
            ))}
            {(Array.isArray(rows) ? rows : []).length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-muted py-3">No entries</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

