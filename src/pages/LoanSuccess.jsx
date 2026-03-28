import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./LoanSuccess.css";

function LoanSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Dynamic Loan Type
  const loanType = location.state?.loanType || "Loan";

  return (
    <div className="success-container">
      <div className="success-card">
        <h2>{loanType} Application Submitted Successfully!</h2>
        <p>Thank you for submitting your application.</p>

        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default LoanSuccess;