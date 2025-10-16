import React, { useEffect, useState } from "react";
import { Package, ClipboardList, TrendingUp, Wallet, BarChart3 } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ stock: 0, orders: 0, expenses: 0, purchase: 0 });

  const cards = [
    {
      title: "Total Stock",
      value: `${stats.stock}`,
      color: "#007bff",
      icon: <Package size={28} />,
      bg: "linear-gradient(135deg, #e0f2ff, #b3d8ff)",
    },
    {
      title: "Orders",
      value: `${stats.orders}`,
      color: "#ffc107",
      icon: <ClipboardList size={28} />,
      bg: "linear-gradient(135deg, #fff5e1, #ffe08a)",
    },
    {
      title: "Approved Purchases",
      value: `${stats.purchase}`,
      color: "#28a745",
      icon: <TrendingUp size={28} />,
      bg: "linear-gradient(135deg, #d1ffd8, #9fffae)",
    },
    {
      title: "Expenses",
      value: `${Number(stats.expenses).toLocaleString()}`,
      color: "#dc3545",
      icon: <Wallet size={28} />,
      bg: "linear-gradient(135deg, #ffd4d8, #ff9ca4)",
    },
  ];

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
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/manager/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setStats({
          stock: data.stock ?? 0,
          orders: data.orders ?? 0,
          expenses: data.expenses ?? 0,
          purchase: data.purchase ?? 0,
        });
      } catch (e) {
        console.error("Load dashboard error", e);
      }
    };
    if (token) load();
  }, [token]);

  return (
    <div className="d-flex justify-content-center align-items-start py-5" style={{ minHeight: "100vh" }}>
      <div
        className="container bg-white shadow-lg rounded-4 p-4"
        style={{ maxWidth: "1150px", border: "2px solid #e6f0ff", backdropFilter: "blur(8px)" }}
      >
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h2 className="fw-bold text-dark mb-0 d-flex align-items-center">
            <BarChart3 size={30} className="me-2 text-primary" /> Manager Dashboard
          </h2>
          <span className="badge bg-primary-subtle text-primary fs-6 px-3 py-2 shadow-sm">
            Today: {new Date().toLocaleDateString()}
          </span>
        </div>

        <div className="row g-4">
          {cards.map((c, i) => (
            <div key={i} className="col-md-3 col-sm-6">
              <div
                className="card text-center shadow-sm border-0"
                style={{ borderRadius: "18px", background: c.bg, color: c.color, cursor: "pointer", transform: "scale(1)", transition: "all 0.3s ease-in-out" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.05)";
                }}
              >
                <div className="card-body py-4">
                  <div className="mb-2">{c.icon}</div>
                  <h6 className="fw-semibold text-dark">{c.title}</h6>
                  <h4 className="fw-bold">{c.value}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <hr className="my-5" style={{ borderTop: "2px solid #eef3fa" }} />
      </div>
    </div>
  );
}

