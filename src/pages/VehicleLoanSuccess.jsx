import React from "react";
import { Link } from "react-router-dom";
import "./LoanSuccess.css"; // Use the same CSS as HomeLoan success or create new

function VehicleLoanSuccess() {
  return (
    <div className="loan-success-page">
      <div className="success-card">
        {/* ✅ Checkmark Icon */}
        <div className="success-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#4CAF50"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        {/* Success Text */}
        <h2>Vehicle Loan Application Submitted Successfully!</h2>
        <p>Thank you for submitting your application. Our team will contact you soon.</p>

        {/* Go to Dashboard Button */}
        <Link to="/dashboard" className="dashboard-btn">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default VehicleLoanSuccess;