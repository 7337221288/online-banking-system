import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaLock,
  FaUser,
  FaQuestionCircle,
  FaChartLine,
  FaExclamationTriangle
} from "react-icons/fa";

// ✅ ONLY THESE PATHS UPDATED
const services = [
  { name: "Manage Cards", icon: <FaCreditCard />, path: "/dashboard/cards" },
  { name: "Apply for Loan", icon: <FaMoneyBillWave />, path: "/dashboard/loan" },
  { name: "Pay Bills", icon: <FaMoneyBillWave />, path: "/dashboard/billpay" },
  { name: "Security", icon: <FaLock />, path: "/dashboard/security" },
  { name: "Manage Profile", icon: <FaUser />, path: "/dashboard/profile" },
  { name: "Help Center", icon: <FaQuestionCircle />, path: "/dashboard/help" },

  // ❌ NO CHANGE (as you asked)
  { name: "Investments", icon: <FaChartLine />, path: "/investments" },
  { name: "Raise Complaint", icon: <FaExclamationTriangle />, path: "/raise-complaint" }
];

function ServiceDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "30px", maxWidth: "1000px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#004080", marginBottom: "20px" }}>Services</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "20px"
      }}>
        {services.map((service, idx) => (
          <div
            key={idx}
            onClick={() => navigate(service.path)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              backgroundColor: "#f0f8ff",
              borderRadius: "10px",
              cursor: "pointer",
              textAlign: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
            }}
          >
            <div style={{ fontSize: "32px", marginBottom: "10px", color: "#004080" }}>
              {service.icon}
            </div>
            <div style={{ fontSize: "16px", fontWeight: "500" }}>
              {service.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceDashboard;