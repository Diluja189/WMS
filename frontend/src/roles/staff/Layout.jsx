import React from "react";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext.jsx";

// ✅ Use PascalCase component names
import Dashboard from "./pages/dashboard.jsx";
import CreatePurchaseRequest from "./pages/create-purchase-request.jsx";
import ReceiveQcGoods from "./pages/receive-qc-goods.jsx";
import InventoryManagement from "./pages/inventory-management.jsx";
import PackingDispatch from "./pages/packing-dispatch.jsx";
import ExpenseEntry from "./pages/expense-entry.jsx";
import LedgerView from "./pages/ledger-view.jsx";
import ActivityLog from "./pages/activity-log.jsx";
import PurchaseRequests from "./pages/purchase-requests.jsx";

export default function Layout() {
  const { user, token } = useAuth();
  return (
    <div>
      <nav className="navbar navbar-expand">
        <div className="container">
          <Link className="navbar-brand" to="/">Staff</Link>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="create-purchase-request">Create Purchase Request</Link></li>
            <li className="nav-item"><Link className="nav-link" to="purchase-requests">My Purchase Requests</Link></li>
            <li className="nav-item"><Link className="nav-link" to="receive-qc-goods">Receive QC Goods</Link></li>
            <li className="nav-item"><Link className="nav-link" to="inventory-management">Inventory Management</Link></li>
            <li className="nav-item"><Link className="nav-link" to="packing-dispatch">Packing Dispatch</Link></li>
            <li className="nav-item"><Link className="nav-link" to="expense-entry">Expense Entry</Link></li>
            <li className="nav-item"><Link className="nav-link" to="ledger-view">Ledger View</Link></li>
            <li className="nav-item"><Link className="nav-link" to="activity-log">Activity Log</Link></li>
          </ul>
        </div>
      </nav>

      <div className="container page">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="create-purchase-request" element={<CreatePurchaseRequest />} />
          <Route path="receive-qc-goods" element={<ReceiveQcGoods />} />
          <Route path="purchase-requests" element={<PurchaseRequests />} />
          <Route path="inventory-management" element={<InventoryManagement />} />
          <Route path="packing-dispatch" element={<PackingDispatch />} />
          <Route path="expense-entry" element={<ExpenseEntry />} />
          <Route path="ledger-view" element={<LedgerView />} />
          <Route path="activity-log" element={<ActivityLog />} />
          <Route index element={<Navigate to="dashboard" />} />
        </Routes>
      </div>
    </div>
  );
}
