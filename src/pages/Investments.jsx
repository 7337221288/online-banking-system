import React from "react";
import "./Investments.css";
import { useNavigate } from "react-router-dom";

function Investments() {

  const navigate = useNavigate();

  return (
    <div className="investments-container">

      {/* ===== HEADER ===== */}
      <div className="investments-header">
        <h2>💼 Investments</h2>
        <p>Grow your wealth with smart investment options</p>
      </div>

      {/* ===== SUMMARY CARD ===== */}
      <div className="summary-card">
        <h3>Total Investments</h3>
        <h1>₹ 1,25,000</h1>
        <p>Last Updated: Today</p>
      </div>

      {/* ===== INVESTMENT OPTIONS ===== */}
      <div className="investment-grid">

        {/* FD */}
        <div className="investment-card">
          <h3>Fixed Deposits</h3>
          <p>Safe and secure returns with guaranteed interest.</p>
          <button onClick={() => navigate("/dashboard/fd")}>
            Invest Now
          </button>
        </div>

        {/* MUTUAL FUNDS */}
        <div className="investment-card">
          <h3>Mutual Funds</h3>
          <p>Market-linked investments for higher growth.</p>
          <button onClick={() => navigate("/dashboard/mutual-funds")}>
            Explore
          </button>
        </div>

        {/* SIP */}
        <div className="investment-card">
          <h3>SIP Plans</h3>
          <p>Invest small amounts regularly for long-term benefits.</p>
          <button onClick={() => navigate("/dashboard/sip")}>
            Start SIP
          </button>
        </div>

        {/* GOLD */}
        <div className="investment-card">
          <h3>Gold Investment</h3>
          <p>Invest in digital gold easily and securely.</p>
          <button onClick={() => navigate("/dashboard/gold")}>
            Buy Gold
          </button>
        </div>

      </div>

    </div>
  );
}

export default Investments;