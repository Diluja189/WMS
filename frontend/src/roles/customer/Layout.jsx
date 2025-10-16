import React from "react";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext.jsx";

import MyOrders from "./pages/my-orders.jsx";
import PlaceOrder from "./pages/place-order.jsx";
import PaymentsInvoices from "./pages/payments-invoices.jsx";
import ReturnCreditNote from "./pages/return-credit-note.jsx";
import FeedbackSupport from "./pages/feedback-support.jsx";
import ProfileSettings from "./pages/profile-settings.jsx";

export default function Layout() {
  const { user, token } = useAuth();
  return (
    <div>
      <nav className="navbar navbar-expand">
        <div className="container">
          <Link className="navbar-brand" to="/">Customer</Link>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="/customer/my-orders">My Orders</a></li>
            <li className="nav-item"><a className="nav-link" href="/customer/place-order">Place Order</a></li>
            <li className="nav-item"><a className="nav-link" href="/customer/payments-invoices">Payments Invoices</a></li>
            <li className="nav-item"><a className="nav-link" href="/customer/return-credit-note">Return Credit Note</a></li>
            <li className="nav-item"><a className="nav-link" href="/customer/feedback-support">Feedback Support</a></li>
            <li className="nav-item"><a className="nav-link" href="/customer/profile-settings">Profile Settings</a></li>
          </ul>
        </div>
      </nav>

      <div className="container page">
        <Routes>
          <Route path="my-orders" element={<MyOrders />} />
          <Route path="place-order" element={<PlaceOrder />} />
          <Route path="payments-invoices" element={<PaymentsInvoices />} />
          <Route path="return-credit-note" element={<ReturnCreditNote />} />
          <Route path="feedback-support" element={<FeedbackSupport />} />
          <Route path="profile-settings" element={<ProfileSettings />} />
          <Route index element={<Navigate to="my-orders" />} />
        </Routes>
      </div>
    </div>
  );
}
