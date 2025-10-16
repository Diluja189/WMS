import React, { useState } from "react";
import { MessageSquare, Send, Smile, AlertCircle, MailCheck, Headphones } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../../../auth/AuthContext.jsx";
import { API_URL } from "../../../auth/api.js";

export default function FeedbackSupport() {
  const { token } = useAuth();
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await fetch(`${API_URL}/customer/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ message: feedback }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out?.error || `Failed (status ${res.status})`);
      setSubmitted(true);
      setFeedback("");
      setTimeout(() => setSubmitted(false), 3000);
    } catch (e) {
      setErr(String(e.message || e));
    }
  };

  return (
    <div style={{ minHeight: "100vh", width: "100%", background: "linear-gradient(135deg, #dbeafe, #e0f2fe, #f0f9ff)", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Poppins, sans-serif", padding: "40px 10px" }}>
      <div className="card shadow-lg border-0 p-4 w-100" style={{ maxWidth: "600px", borderRadius: "18px", background: "white" }}>
        <div className="text-center mb-4">
          <Headphones size={50} className="text-primary mb-2" />
          <h3 className="fw-bold text-primary">Feedback & Support</h3>
          <p className="text-muted mb-0">We’re here to help! Share your thoughts, suggestions, or issues.</p>
        </div>

        {err && <div className="alert alert-warning">{err}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold d-flex align-items-center">
              <Smile size={18} className="me-2 text-success" />
              Your Message
            </label>
            <textarea className="form-control shadow-sm" rows="4" placeholder="Write your feedback or describe the issue..." value={feedback} onChange={(e) => setFeedback(e.target.value)} required style={{ borderRadius: "10px", borderColor: "#cbd5e1" }} />
          </div>
          <button type="submit" className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold" style={{ borderRadius: "10px", background: "linear-gradient(90deg, #2563eb, #1d4ed8)", border: "none", padding: "10px 0", transition: "all 0.3s ease" }}>
            <Send size={18} /> Submit Feedback
          </button>
        </form>

        {submitted && (
          <div className="alert alert-success mt-4 d-flex align-items-center" role="alert" style={{ borderRadius: "10px", backgroundColor: "#dcfce7", border: "none" }}>
            <MailCheck className="me-2 text-success" size={20} />
            <div className="fw-semibold">Thank you! Your feedback was sent successfully.</div>
          </div>
        )}

        <div className="text-center mt-4 text-muted small">
          <AlertCircle size={16} className="me-1 text-warning" />
          For urgent issues, contact support at <span className="fw-semibold text-primary">support@example.com</span>
        </div>
      </div>
    </div>
  );
}

