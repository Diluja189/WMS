import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { Warehouse, ShieldCheck, Users, Truck, Boxes } from "lucide-react";
import { AuthProvider, useAuth } from "./auth/AuthContext.jsx";
import { API_URL } from "./auth/api.js";
import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
import SetupManager from "./auth/SetupManager.jsx";
import ManagerLayout from "./roles/manager/Layout.jsx";
import StaffLayout from "./roles/staff/Layout.jsx";
import SupplierLayout from "./roles/supplier/Layout.jsx";
import CustomerLayout from "./roles/customer/Layout.jsx";

function Protected({ children, allow }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth/login" replace />;
  if (allow && !allow.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function Home() {
  const { user, logout } = useAuth();
  const [managerExists, setManagerExists] = useState(true);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/auth/manager-exists`);
        const data = await res.json();
        setManagerExists(Boolean(data?.exists));
      } catch {
        setManagerExists(true);
      }
    };
    if (!user) check();
  }, [user]);
  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0ea5e9 0%, #f8fafc 40%, #1e293b10 100%)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div className="container py-5">
        {/* Header / Branding */}
        <div className="text-center mb-4">
          <div className="d-inline-flex align-items-center justify-content-center mb-2 rounded-circle" style={{ width: 64, height: 64, background: "linear-gradient(135deg, #0ea5e9, #38bdf8)" }}>
            <Warehouse size={32} color="#fff" />
          </div>
          <h1 className="fw-bold mb-1" style={{ color: "#0f172a" }}>Warehouse Management System</h1>
          <div className="text-muted" style={{ fontSize: 14 }}>Streamlined operations for Managers, Staff, Suppliers and Customers</div>
        </div>

        {/* Auth Actions */}
        <div className="d-flex align-items-center justify-content-center mb-2 gap-2">
          {user ? (
            <>
              <span className="text-muted" style={{ fontSize: 14 }}>
                Logged in as <b>{user.name}</b> ({user.role})
              </span>
              <button className="btn btn-outline-danger btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-primary" style={{ background: "linear-gradient(90deg, #0ea5e9, #0284c7)", border: 0 }} to="/auth/login">
                <ShieldCheck size={16} className="me-1" /> Login
              </Link>
              <Link className="btn btn-success" style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)", border: 0 }} to="/auth/register">
                Create Customer Account
              </Link>
              {!managerExists && (
                <Link className="btn btn-outline-secondary" to="/auth/setup-manager">
                  Setup Manager
                </Link>
              )}
            </>
          )}
        </div>
        {!user && (
          <div className="text-center text-muted mb-4" style={{ fontSize: 12 }}>
            Note: Staff and Suppliers are added by Managers; only Customers can self-register.
          </div>
        )}

        {/* Quick Role Tiles */}
        <div className="row g-3" style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="col-6 col-md-3">
            <Link to="/manager" className="text-decoration-none">
              <div className="card shadow-sm border-0 text-center h-100" style={{ borderRadius: 14, cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 18px rgba(2,132,199,.18)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--bs-box-shadow-sm)';}}
              >
                <div className="card-body py-4">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 46, height: 46, background: "#e0f2fe" }}>
                    <ShieldCheck size={22} className="text-primary" />
                  </div>
                  <div className="fw-semibold text-dark">Manager</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>Dashboards & approvals</div>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-6 col-md-3">
            <Link to="/staff" className="text-decoration-none">
              <div className="card shadow-sm border-0 text-center h-100" style={{ borderRadius: 14, cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 18px rgba(2,132,199,.18)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--bs-box-shadow-sm)';}}
              >
                <div className="card-body py-4">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 46, height: 46, background: "#ecfeff" }}>
                    <Boxes size={22} className="text-info" />
                  </div>
                  <div className="fw-semibold text-dark">Staff</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>Inventory & operations</div>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-6 col-md-3">
            <Link to="/supplier" className="text-decoration-none">
              <div className="card shadow-sm border-0 text-center h-100" style={{ borderRadius: 14, cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 18px rgba(2,132,199,.18)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--bs-box-shadow-sm)';}}
              >
                <div className="card-body py-4">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 46, height: 46, background: "#f0fdf4" }}>
                    <Truck size={22} className="text-success" />
                  </div>
                  <div className="fw-semibold text-dark">Supplier</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>POs & dispatch</div>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-6 col-md-3">
            <Link to="/customer" className="text-decoration-none">
              <div className="card shadow-sm border-0 text-center h-100" style={{ borderRadius: 14, cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 18px rgba(2,132,199,.18)';}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='var(--bs-box-shadow-sm)';}}
              >
                <div className="card-body py-4">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 46, height: 46, background: "#f1f5f9" }}>
                    <Users size={22} className="text-secondary" />
                  </div>
                  <div className="fw-semibold text-dark">Customer</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>Orders & invoices</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/setup-manager" element={<SetupManager />} />

        <Route path="/manager/*" element={
          <Protected allow={["manager"]}><ManagerLayout /></Protected>
        } />
        <Route path="/staff/*" element={
          <Protected allow={["staff"]}><StaffLayout /></Protected>
        } />
        <Route path="/supplier/*" element={
          <Protected allow={["supplier"]}><SupplierLayout /></Protected>
        } />
        <Route path="/customer/*" element={
          <Protected allow={["customer"]}><CustomerLayout /></Protected>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
