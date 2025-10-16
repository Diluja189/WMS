import React, { useEffect, useState } from "react";
import { FileCheck2, CheckCircle, XCircle, Trash2 } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function PurchaseApprovals() {
  const { token } = useAuth();
  const [requests, setRequests] = useState([]);

  const load = async () => {
    try {
      const res = await fetch(`${API_URL}/manager/purchase-approvals`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setRequests(data);
    } catch (e) {
      console.error("Load PRs error", e);
      alert("Failed to load purchase requests");
    }
  };

  const approve = async (id) => {
    try {
      const res = await fetch(`${API_URL}/manager/purchase-approvals/${id}/approve`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error((await res.json()).error || "Approve failed");
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this purchase request?")) return;
    try {
      const res = await fetch(`${API_URL}/manager/purchase-approvals/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error((await res.json()).error || "Delete failed");
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  const rejectReq = async (id) => {
    try {
      const res = await fetch(`${API_URL}/manager/purchase-approvals/${id}/reject`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error((await res.json()).error || "Reject failed");
      await load();
    } catch (e) {
      alert(e.message);
    }
  };

  // ✅ Apply full gradient background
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

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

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
          <FileCheck2 size={32} className="me-2 text-primary" />
          <h2 className="fw-bold text-dark mb-0">Purchase Approvals</h2>
        </div>
        <p className="text-secondary mb-4">
          Review and approve or reject new purchase requests.
        </p>

        {/* Table */}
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
                <th>Item</th>
                <th>Supplier</th>
                <th>Qty</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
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
                  <td>{r.item_name || r.item_sku || r.item_id}</td>
                  <td>{r.supplier_company || r.supplier_id}</td>
                  <td>{r.qty}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-outline-success btn-sm me-2 shadow-sm"
                      style={{ borderRadius: "20px", transition: "0.3s" }}
                      onClick={() => approve(r.id)}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.boxShadow = "0 0 10px rgba(40,167,69,0.6)")
                      }
                      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                    >
                      <CheckCircle size={17} className="me-1" />
                      Approve
                    </button>
                    <button
                      className="btn btn-outline-warning btn-sm me-2 shadow-sm"
                      style={{ borderRadius: "20px", transition: "0.3s" }}
                      onClick={() => rejectReq(r.id)}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.boxShadow = "0 0 10px rgba(255,193,7,0.6)")
                      }
                      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                    >
                      <XCircle size={17} className="me-1" />
                      Reject
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm shadow-sm"
                      style={{ borderRadius: "20px", transition: "0.3s" }}
                      onClick={() => remove(r.id)}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.boxShadow = "0 0 10px rgba(220,53,69,0.6)")
                      }
                      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                    >
                      <Trash2 size={17} className="me-1" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No pending requests
                  </td>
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
