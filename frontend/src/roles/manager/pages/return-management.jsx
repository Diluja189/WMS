import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function ReturnManagement() {
  const { token } = useAuth();
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/return-management`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `Failed (status ${res.status})`);
      setRows(Array.isArray(data) ? data : []);
      setErr("");
    } catch (e) {
      setErr(String(e.message || e));
      setRows([]);
    }
  };

  // ✅ Apply global gradient background
  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #dff3ff 0%, #f7fbff 50%, #e4f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  useEffect(() => { if (token) load(); }, [token]);

  return (
    <div
      className="d-flex justify-content-center align-items-start py-5"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="container bg-white shadow-lg rounded-4 p-4"
        style={{
          maxWidth: "950px",
          border: "2px solid #e6f0ff",
          backdropFilter: "blur(6px)",
        }}
      >
        {/* Header */}
        <div className="d-flex align-items-center mb-3">
          <RotateCcw size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Return Management</h2>
        </div>
        <p className="text-secondary mb-4">
          Review and approve product return requests from customers.
        </p>

        {err && <div className="alert alert-warning">{err}</div>}
        {/* Table Section */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead
              style={{
                background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)",
                color: "white",
              }}
            >
              <tr>
                <th>ID</th>
                <th>Order</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="text-center">Approve</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(rows) ? rows : []).map((r) => (
                <tr
                  key={r.id}
                  style={{ transition: "0.3s" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#f1f8ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <td className="fw-semibold">{r.id}</td>
                  <td>{r.order || r.order_id || r.so_id || '-'}</td>
                  <td>{r.reason}</td>
                  <td>
                    <span
                      className={`badge px-3 py-2 shadow-sm ${
                        r.status === "APPROVED" || r.status === "Approved"
                          ? "bg-success"
                          : r.status === "Rejected"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                      style={{ fontSize: "0.9rem" }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="text-center">—</td>
                </tr>
              ))}
              {(Array.isArray(rows) ? rows : []).length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">No returns</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="text-center text-muted mt-4">
          {/* <small>© 2025 Warehouse Manager Portal</small> */}
        </div>
      </div>
    </div>
  );
}
