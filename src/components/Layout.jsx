import React from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  FaUniversity,
  FaBell,
  FaExchangeAlt,
  FaHistory,
  FaHandHoldingUsd,
  FaCreditCard,
  FaUserPlus,
  FaDownload,
  FaUser,
  FaCog,
  FaShieldAlt,
  FaQuestionCircle,
  FaSignOutAlt,
  FaHome,            // ✅ Home Icon
  FaFileInvoiceDollar, // ✅ Bills Icon
  FaThList           // ✅ Services Icon
} from "react-icons/fa";

function Layout() {
  const location = useLocation();
  
  const handleLogout = () => {
    localStorage.clear(); // Clearing storage is better practice
    window.location.href = "/";
  };

  // Check if we are on the Download Statement page
  const isDownloadPage = location.pathname === "/dashboard/download-statement";

  return (
    <div>
      {/* ===== DASHBOARD HEADER (hide on Download Statement) ===== */}
      {!isDownloadPage && (
        <div className="topHeader">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FaUniversity size={26} color="#2563eb" />
            <div className="logo">Online Banking</div>
          </div>

          <div className="headerRight">
            <FaBell size={20} />
            <button className="logoutBtn" onClick={handleLogout}>
              <FaSignOutAlt style={{ marginRight: "6px" }} />
              Logout
            </button>
          </div>
        </div>
      )}

      {/* ===== LAYOUT WITH SIDEBAR ===== */}
      <div className="layout">
        {/* ===== SIDEBAR ===== */}
        <div className="sidebar">
          <h3>BANKING</h3>

          {/* ✅ 1. HOME LINK ADDED HERE */}
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""} end>
            <FaHome /> Dashboard
          </NavLink>

          <NavLink to="/dashboard/transfer" className={({ isActive }) => isActive ? "active" : ""}>
            <FaExchangeAlt /> Transfer Money
          </NavLink>

          <NavLink to="/dashboard/transactions" className={({ isActive }) => isActive ? "active" : ""}>
            <FaHistory /> Transaction History
          </NavLink>

          {/* ✅ 2. BILLS & SERVICES ADDED HERE */}
          <NavLink to="/dashboard/bills" className={({ isActive }) => isActive ? "active" : ""}>
            <FaFileInvoiceDollar /> Bills
          </NavLink>

          <NavLink to="/dashboard/services" className={({ isActive }) => isActive ? "active" : ""}>
            <FaThList /> Services
          </NavLink>

          <NavLink to="/dashboard/loan" className={({ isActive }) => isActive ? "active" : ""}>
            <FaHandHoldingUsd /> Apply for Loan
          </NavLink>

          <NavLink to="/dashboard/cards" className={({ isActive }) => isActive ? "active" : ""}>
            <FaCreditCard /> Manage Cards
          </NavLink>

          <NavLink to="/dashboard/add-beneficiary" className={({ isActive }) => isActive ? "active" : ""}>
            <FaUserPlus /> Add Beneficiary
          </NavLink>

          <NavLink to="/dashboard/download-statement" className={({ isActive }) => isActive ? "active" : ""}>
            <FaDownload /> Download Statement
          </NavLink>

          <h3>ACCOUNT</h3>

          <NavLink to="/dashboard/profile" className={({ isActive }) => isActive ? "active" : ""}>
            <FaUser /> Profile
          </NavLink>

          <NavLink to="/dashboard/settings" className={({ isActive }) => isActive ? "active" : ""}>
            <FaCog /> Settings
          </NavLink>

          <NavLink to="/dashboard/security" className={({ isActive }) => isActive ? "active" : ""}>
            <FaShieldAlt /> Security
          </NavLink>

          <NavLink to="/dashboard/help" className={({ isActive }) => isActive ? "active" : ""}>
            <FaQuestionCircle /> Help Centre
          </NavLink>
        </div>

        {/* ===== MAIN CONTENT ===== */}
        <div
          className="main"
          style={{
            backgroundColor: "#dbeafe",
            minHeight: "100vh",
            padding: "20px"
          }}
        >
          <Outlet context={{ isDownloadPage }} />
        </div>
      </div>
    </div>
  );
}

export default Layout;