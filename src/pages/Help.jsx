import React, { useState, useEffect } from "react";
import "./HelpCentre.css";

function HelpCentre() {
  const [search, setSearch] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // 🔥 INIT FROM LOCALSTORAGE DIRECTLY
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("tickets");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issue: ""
  });

  // ===== FAQ List =====
  const faqs = [
    { q: "How to check account balance?", a: "Go to Dashboard to view balance." },
    { q: "How to transfer money?", a: "Use Fund Transfer section." },
    { q: "How to apply loan?", a: "Go to Loans section and apply." },
    { q: "How to block card?", a: "Go to Cards → Block Card option." }
  ];

  // 🔥 SAVE ONLY HERE (single source of truth)
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // ===== FILTER FAQ =====
  const filteredFAQs = faqs.filter((f) =>
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ SUBMIT FUNCTION (CLEAN)
  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.issue) {
      alert("Fill all fields");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    // FAQ match check
    const match = faqs.find(f =>
      formData.issue.toLowerCase().includes(f.q.toLowerCase())
    );

    if (match) {
      const confirmSubmit = window.confirm(
        `Answer found:\n\n${match.a}\n\nStill submit request?`
      );
      if (!confirmSubmit) return;
    }

    const newTicket = {
      id: Date.now(),
      ...formData,
      status: "Pending"
    };

    // 🔥 ONLY STATE UPDATE (no manual localStorage here)
    setTickets(prev => [newTicket, ...prev]);

    setSuccessMsg("✅ Ticket submitted! ID: " + newTicket.id);

    setFormData({
      name: "",
      email: "",
      issue: ""
    });
  };

  return (
    <div className="content">
      <div className="help-container">
        <h2>🛠 Help Centre</h2>
        <p>How can we assist you today?</p>

        {successMsg && <div className="success-box">{successMsg}</div>}

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search your issue..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        {/* FAQ */}
        <div className="faq-section">
          <h3>Frequently Asked Questions</h3>

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((f, i) => (
              <div key={i} className="faq-card">
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))
          ) : (
            <p className="no-result">No results found</p>
          )}
        </div>

        {/* CONTACT FORM */}
        <div className="contact-box">
          <h3>Contact Support</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="issue"
            placeholder="Describe your issue"
            value={formData.issue}
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>
            Submit Request
          </button>
        </div>

        {/* TICKETS */}
        <div className="ticket-section">
          <h3>Your Requests</h3>

          {tickets.length === 0 ? (
            <p>No requests yet</p>
          ) : (
            tickets.map((t) => (
              <div key={t.id} className="ticket-card">
                <p><b>ID:</b> {t.id}</p>
                <p><b>Issue:</b> {t.issue}</p>
                <p>
                  <b>Status:</b>{" "}
                  <span className={t.status === "Pending" ? "pending" : "resolved"}>
                    {t.status}
                  </span>
                </p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default HelpCentre;