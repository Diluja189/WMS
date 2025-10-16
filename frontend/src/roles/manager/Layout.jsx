import React, { useEffect } from "react";
import { NavLink, Link, Routes, Route, Navigate } from "react-router-dom";
import ErrorBoundary from "../../components/ErrorBoundary.jsx";
import { useAuth } from "../../auth/AuthContext.jsx";
import {
  Warehouse,
  LogOut,
  User,
  BarChart3,
  FileCheck2,
  FlaskConical,
  ShoppingCart,
  Truck,
  Wallet,
  RotateCcw,
  FileText,
  LineChart,
  Package,
  Building2,
  Users
} from "lucide-react";

import Dashboard from "./pages/dashboard.jsx";
import PurchaseApprovals from "./pages/purchase-approvals.jsx";
import QcApprovals from "./pages/qc-approvals.jsx";
import SalesApprovals from "./pages/sales-approvals.jsx";
import DispatchConfirmation from "./pages/dispatch-confirmation.jsx";
import ExpenseApprovals from "./pages/expense-approvals.jsx";
import ReturnManagement from "./pages/return-management.jsx";
import FinanceLedger from "./pages/finance-ledger.jsx";
import Reports from "./pages/reports.jsx";
import Products from "./pages/products.jsx";
import SupplierManagement from "./pages/supplier-management.jsx";
import UserManagement from "./pages/user-management.jsx";

export default function Layout() {
  const { user, logout } = useAuth();

  useEffect(() => {
    document.body.style.background = "#f8fafc";
    document.body.style.minHeight = "100vh";
    return () => { document.body.style.background = ""; };
  }, []);

  return (
    <div>
      <nav className="navbar navbar-expand bg-white border-bottom shadow-sm sticky-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/manager">
            <span className="me-2 d-inline-flex align-items-center justify-content-center rounded-circle" style={{ width: 34, height: 34, background: "#111827", color: "#fff" }}>
              <Warehouse size={18} />
            </span>
            <span className="fw-semibold" style={{ color: "#111827" }}>Manager Console</span>
          </Link>
          <div className="ms-auto d-flex align-items-center gap-2">
            <div className="small d-none d-md-flex align-items-center me-2" style={{ color: "#111827" }}>
              <User size={16} className="me-1" /> {user?.name || "Manager"}
            </div>
            <button className="btn btn-sm btn-outline-dark d-flex align-items-center" onClick={logout} style={{ borderRadius: 20 }}>
              <LogOut size={16} className="me-1" /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container-fluid" style={{ paddingTop: 12, paddingBottom: 56 }}>
        <div className="row">
          <aside className="col-12 col-md-3 col-lg-2 p-3 bg-white border-end" style={{ minHeight: "calc(100vh - 56px)" }}>
            <nav className="list-group list-group-flush">
              <NavLink to="dashboard" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <BarChart3 size={18} className="me-2" /> Dashboard
              </NavLink>
              <NavLink to="purchase-approvals" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <FileCheck2 size={18} className="me-2" /> Purchase Approvals
              </NavLink>
              <NavLink to="qc-approvals" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <FlaskConical size={18} className="me-2" /> QC Approvals
              </NavLink>
              <NavLink to="sales-approvals" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <ShoppingCart size={18} className="me-2" /> Sales Approvals
              </NavLink>
              <NavLink to="dispatch-confirmation" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <Truck size={18} className="me-2" /> Dispatch Confirmation
              </NavLink>
              <NavLink to="expense-approvals" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <Wallet size={18} className="me-2" /> Expense Approvals
              </NavLink>
              <NavLink to="return-management" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <RotateCcw size={18} className="me-2" /> Return Management
              </NavLink>
              <NavLink to="finance-ledger" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <FileText size={18} className="me-2" /> Finance Ledger
              </NavLink>
              <NavLink to="reports" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <LineChart size={18} className="me-2" /> Reports
              </NavLink>
              <NavLink to="products" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <Package size={18} className="me-2" /> Products
              </NavLink>
              <NavLink to="suppliers" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <Building2 size={18} className="me-2" /> Suppliers
              </NavLink>
              <NavLink to="user-management" className={({isActive}) => "list-group-item list-group-item-action d-flex align-items-center"} style={({isActive}) => isActive ? { background: "#ecfdf5", color: "#065f46", borderLeft: "4px solid #10b981" } : {}}>
                <Users size={18} className="me-2" /> User Management
              </NavLink>
            </nav>
          </aside>
          <main className="col-12 col-md-9 col-lg-10 p-4">
            <ErrorBoundary>
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="purchase-approvals" element={<PurchaseApprovals />} />
                <Route path="qc-approvals" element={<QcApprovals />} />
                <Route path="sales-approvals" element={<SalesApprovals />} />
                <Route path="dispatch-confirmation" element={<DispatchConfirmation />} />
                <Route path="expense-approvals" element={<ExpenseApprovals />} />
                <Route path="return-management" element={<ReturnManagement />} />
                <Route path="finance-ledger" element={<FinanceLedger />} />
                <Route path="reports" element={<Reports />} />
                <Route path="products" element={<Products />} />
                <Route path="suppliers" element={<SupplierManagement />} />
                <Route path="user-management" element={<UserManagement />} />
                <Route index element={<Navigate to="dashboard" />} />
              </Routes>
            </ErrorBoundary>
          </main>
        </div>
      </div>
          <footer className="bg-white border-top fixed-bottom">
        <div className="container d-flex justify-content-between align-items-center py-2 small text-muted">
          <span>© Warehouse Management</span>
          <span>Manager Console</span>
        </div>
      </footer></div>
  );
}







