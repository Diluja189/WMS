import React, { useEffect, useState } from "react";
import { BarChart3, TrendingUp } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function Reports() {
  const { token } = useAuth();
  const [reports, setReports] = useState([]);
  const [err, setErr] = useState("");

  // Placeholder: No backend reports endpoint available.
  // Keeping an empty list to remove hardcoded sample data.

  useEffect(() => {
    document.body.style.background = "linear-gradient(135deg, #dff3ff 0%, #f7fbff 50%, #e4f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    return () => { document.body.style.background = ""; };
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div className="container bg-white shadow-lg rounded-4 p-4" style={{ maxWidth: "950px", border: "2px solid #e6f0ff", backdropFilter: "blur(6px)" }}>
        <div className="d-flex align-items-center mb-3">
          <BarChart3 size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Reports & Analytics</h2>
        </div>

        <div className="d-flex align-items-center p-3 rounded-3 shadow-sm mb-4" style={{ background: "linear-gradient(90deg, #e3f2fd 0%, #e8faff 100%)", borderLeft: "5px solid #0d6efd" }}>
          <TrendingUp size={24} className="text-primary me-2" />
          <p className="mb-0 text-secondary">Monthly comparison of <strong>Purchases vs Sales</strong></p>
        </div>

        {err && <div className="alert alert-warning">{err}</div>}

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)", color: "white" }}>
              <tr>
                <th>Month</th>
                <th>Purchases</th>
                <th>Sales</th>
                <th>Expenses</th>
              </tr>
            </thead>
            <tbody>
              {(Array.isArray(reports) ? reports : []).map((r, index) => (
                <tr key={index}>
                  <td className="fw-semibold">{r.month}</td>
                  <td>{r.purchases}</td>
                  <td className="text-success fw-semibold">{r.sales}</td>
                  <td className="text-danger fw-semibold">{r.expenses}</td>
                </tr>
              ))}
              {(Array.isArray(reports) ? reports : []).length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">No reports</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

