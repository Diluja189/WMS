import React from "react";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext.jsx";

// ✅ Fix: Use PascalCase component names (no dashes)
import PurchaseOrders from "./pages/purchase-orders.jsx";
import DispatchEntry from "./pages/dispatch-entry.jsx";
import ReturnReplacement from "./pages/return-replacement.jsx";
import PaymentStatus from "./pages/payment-status.jsx";
import ProfileDocuments from "./pages/profile-documents.jsx";

export default function Layout() {
  const { user, token } = useAuth();

  return (
    <div>
      <nav className="navbar navbar-expand">
        <div className="container">
          <Link className="navbar-brand" to="/">Supplier</Link>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="/supplier/purchase-orders">Purchase Orders</a></li>
            <li className="nav-item"><a className="nav-link" href="/supplier/dispatch-entry">Dispatch Entry</a></li>
            <li className="nav-item"><a className="nav-link" href="/supplier/return-replacement">Return Replacement</a></li>
            <li className="nav-item"><a className="nav-link" href="/supplier/payment-status">Payment Status</a></li>
            <li className="nav-item"><a className="nav-link" href="/supplier/profile-documents">Profile Documents</a></li>
          </ul>
        </div>
      </nav>

      <div className="container page">
        <Routes>
          <Route path="purchase-orders" element={<PurchaseOrders />} />
          <Route path="dispatch-entry" element={<DispatchEntry />} />
          <Route path="return-replacement" element={<ReturnReplacement />} />
          <Route path="payment-status" element={<PaymentStatus />} />
          <Route path="profile-documents" element={<ProfileDocuments />} />
          <Route index element={<Navigate to="purchase-orders" />} />
        </Routes>
      </div>
    </div>
  );
}
