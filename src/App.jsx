import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🌐 Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// 🏦 Layout & Dashboard
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";

// 💳 Banking
import TransferMoney from "./pages/TransferMoney";
import TransactionsHistory from "./pages/TransactionsHistory";
import AddBeneficiary from "./pages/AddBeneficiary";
import ManageCards from "./pages/ManageCards";
import DownloadStatement from "./pages/DownloadStatement";
import BillPay from "./pages/BillPay";
import Services from "./pages/Services";

// 💰 Loans
import ApplyLoan from "./pages/ApplyLoan";
import HomeLoan from "./pages/HomeLoan";
import VehicleLoan from "./pages/VehicleLoan";
import PersonalLoan from "./pages/PersonalLoan";
import EducationLoan from "./pages/EducationLoan";
import BusinessLoan from "./pages/BusinessLoan";
import LoanAgainstProperty from "./pages/LoanAgainstProperty";
import CreditCardLoan from "./pages/CreditCardLoan";
import GoldLoan from "./pages/GoldLoan";
import AgricultureLoan from "./pages/AgricultureLoan";
import ConstructionLoan from "./pages/ConstructionLoan";
import ConsumerDurableLoan from "./pages/ConsumerDurableLoan";
import OverdraftLoan from "./pages/OverdraftLoan";

// 👤 Account
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Security from "./pages/Security";
import Help from "./pages/Help";

// 🆕 New Pages & Investments
import Support from "./pages/Help"; // alias
import Investments from "./pages/Investments";
import RaiseComplaint from "./pages/RaiseComplaint";

import FD from "./pages/FD";
import MutualFunds from "./pages/MutualFunds";
import SIP from "./pages/SIP";
import Gold from "./pages/Gold";
import LoanSuccess from "./pages/LoanSuccess";
import VehicleLoanSuccess from "./pages/VehicleLoanSuccess";

function App() {
  return (
    <Router>
      <Routes>
        {/* 🌐 Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🏦 Dashboard Layout - Header/Sidebar kanipinchali ante ila pettali */}
        <Route path="/dashboard" element={<Layout />}>
          
          <Route index element={<Dashboard />} />

          {/* Banking */}
          <Route path="transfer" element={<TransferMoney />} />
          <Route path="transactions" element={<TransactionsHistory />} />
          <Route path="add-beneficiary" element={<AddBeneficiary />} />
          <Route path="cards" element={<ManageCards />} />
          
          {/* ✅ Bills & Services Correct Paths */}
          <Route path="bills" element={<BillPay />} />
          <Route path="services" element={<Services />} />

          <Route path="download-statement" element={<DownloadStatement />} />

          {/* Loans */}
          <Route path="loan" element={<ApplyLoan />} />
          <Route path="home-loan" element={<HomeLoan />} />
          <Route path="vehicle-loan" element={<VehicleLoan />} />
          <Route path="personal-loan" element={<PersonalLoan />} />
          <Route path="education-loan" element={<EducationLoan />} />
          <Route path="business-loan" element={<BusinessLoan />} />
          <Route path="lap-loan" element={<LoanAgainstProperty />} />
          <Route path="creditcard-loan" element={<CreditCardLoan />} />
          <Route path="gold-loan" element={<GoldLoan />} />
          <Route path="agriculture-loan" element={<AgricultureLoan />} />
          <Route path="construction-loan" element={<ConstructionLoan />} />
          <Route path="consumer-loan" element={<ConsumerDurableLoan />} />
          <Route path="overdraft-loan" element={<OverdraftLoan />} />

          {/* Account */}
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="security" element={<Security />} />
          <Route path="help" element={<Help />} />
          <Route path="support" element={<Support />} />

          {/* Investments - Inside Dashboard for Layout */}
          <Route path="fd" element={<FD />} />
          <Route path="mutual-funds" element={<MutualFunds />} />
          <Route path="sip" element={<SIP />} />
          <Route path="gold" element={<Gold />} />
        </Route>

        {/* Separate Pages (Outside Dashboard Layout) */}
        <Route path="/investments" element={<Investments />} />
        <Route path="/raise-complaint" element={<RaiseComplaint />} />
        
        {/* Success Pages - Usually simple pages without sidebar */}
        <Route path="/loan-success" element={<LoanSuccess />} />
        <Route path="/vehicle-loan-success" element={<VehicleLoanSuccess />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <h2 style={{ textAlign: "center", marginTop: "50px" }}>
              404 Page Not Found
            </h2>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;