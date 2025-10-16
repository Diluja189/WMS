import React, { useEffect, useState } from "react";
import axios from "axios";
import { Users, UserPlus } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    designation: "",
  });

  const { token } = useAuth();

  // 🌈 Page background setup
  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #dff3ff 0%, #f7fbff 50%, #e4f2fd 100%)";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = "'Poppins', sans-serif";
    document.body.style.backgroundAttachment = "fixed";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundSize = "cover";
    return () => (document.body.style.background = "");
  }, []);

  // 🟢 Load staff from backend
  const fetchStaff = async () => {
    try {
      const res = await axios.get(`${API_URL}/manager/staff`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch staff error:", err);
      alert("Failed to load staff list");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // 🟢 Form input change
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // 🟢 Add new staff
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${API_URL}/manager/add-staff`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        alert("✅ Staff added successfully!");
        setShowModal(false);
        setForm({ name: "", email: "", password: "", designation: "" });
        fetchStaff(); // reload staff list
      }
    } catch (err) {
      alert(err.response?.data?.error || "❌ Error adding staff");
    }
  };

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
        {/* ===== Header ===== */}
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className="d-flex align-items-center">
            <Users size={32} className="me-2 text-primary" />
            <h2 className="fw-bold text-dark mb-0">Staff Management</h2>
          </div>
          <button
            className="btn btn-success shadow-sm d-flex align-items-center"
            style={{ borderRadius: "20px", transition: "0.3s" }}
            onClick={() => setShowModal(true)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 0 10px rgba(25,135,84,0.6)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            <UserPlus size={18} className="me-2" />
            Add New Staff
          </button>
        </div>

        <p className="text-secondary mb-4">
          Manage your warehouse staff members and their access roles.
        </p>

        {/* ===== Table ===== */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead
              style={{
                background: "linear-gradient(90deg, #198754 0%, #28a745 100%)",
                color: "white",
              }}
            >
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Designation</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  style={{ transition: "0.3s" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#ecfdf5")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <td className="fw-semibold">{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.designation || "-"}</td>
                  <td>
                    <span className="badge bg-success px-3 py-2">
                      {u.role?.charAt(0).toUpperCase() + u.role?.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No staff found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== Modal for Add Staff ===== */}
      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div
                className="modal-header text-white"
                style={{
                  background: "linear-gradient(90deg, #198754 0%, #28a745 100%)",
                }}
              >
                <h5 className="modal-title fw-bold">Add New Staff</h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Designation</label>
                    <input
                      type="text"
                      name="designation"
                      className="form-control"
                      value={form.designation}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    Save Staff
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
