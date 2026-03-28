import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt, // ✅ Correct Dashboard Icon
  FaExchangeAlt,
  FaHistory,
  FaUserPlus,
  FaCreditCard,
  FaHandHoldingUsd,
  FaCog,
  FaShieldAlt,
  FaQuestionCircle,
  FaFileDownload,
  FaUser,
  FaFileInvoiceDollar,
  FaThList
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">🏦 Online Banking</h2>

      {/* ✅ Dashboard First Link */}
      <NavLink 
        to="/dashboard" 
        end
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaTachometerAlt /> Dashboard
      </NavLink>

      <NavLink 
        to="/dashboard/transfer" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaExchangeAlt /> Transfer Money
      </NavLink>

      <NavLink 
        to="/dashboard/transactions" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaHistory /> Transaction History
      </NavLink>

      <NavLink 
        to="/dashboard/bills" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaFileInvoiceDollar /> Bills
      </NavLink>

      <NavLink 
        to="/dashboard/services" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaThList /> Services
      </NavLink>

      <NavLink 
        to="/dashboard/add-beneficiary" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaUserPlus /> Add Beneficiary
      </NavLink>

      <NavLink 
        to="/dashboard/cards" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaCreditCard /> Manage Cards
      </NavLink>

      <NavLink 
        to="/dashboard/loan" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaHandHoldingUsd /> Apply for Loan
      </NavLink>

      <NavLink 
        to="/dashboard/settings" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaCog /> Settings
      </NavLink>

      <NavLink 
        to="/dashboard/security" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaShieldAlt /> Security
      </NavLink>

      <NavLink 
        to="/dashboard/help" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaQuestionCircle /> Help Center
      </NavLink>

      <NavLink 
        to="/dashboard/download-statement" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaFileDownload /> Download Statement
      </NavLink>

      <NavLink 
        to="/dashboard/profile" 
        className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
      >
        <FaUser /> Profile
      </NavLink>

    </div>
  );
};

export default Sidebar;