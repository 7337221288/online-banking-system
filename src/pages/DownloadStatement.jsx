import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { accountData } from "../data/account";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./DownloadStatement.css";

function DownloadStatement() {
  const [period, setPeriod] = useState("3months");
  const [activeTab, setActiveTab] = useState("statements");
  const [transactions, setTransactions] = useState([]);

  const userName = localStorage.getItem("userName") || "User";
  const accountNumber = `${accountData.number}12`;

  // Load transactions for Display
  useEffect(() => {
    const storedTxns = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(storedTxns);
  }, []);

  // ✅ PDF DOWNLOAD FUNCTION (LOGIC MOVED INSIDE)
  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Account Statement", 14, 20);

    doc.setFontSize(12);
    doc.text(`Account Number: ${accountNumber}`, 14, 30);
    doc.text(`Balance: Rs.${accountData.balance}`, 14, 37);
    doc.text(`Period: ${period}`, 14, 44);
    doc.text(`Generated On: ${new Date().toLocaleString()}`, 14, 51);

    const tableColumn = ["Date & Time", "Name", "Amount", "Type"];

    // ✅ 1. Get Data directly from LocalStorage
    const rawTxns = JSON.parse(localStorage.getItem("transactions")) || [];

    // ✅ 2. Fix Time Logic HERE (Just before PDF creation)
    const tableRows = rawTxns.map((tx) => {
      let dateStr = tx.date;

      // If date exists but has NO time (no comma), add time
      if (dateStr && !dateStr.includes(",")) {
        dateStr = `${dateStr}, 12:00:00 PM`;
      }

      return [
        dateStr, // Use the fixed date string
        tx.name || tx.biller,
        `Rs.${tx.amount}`,
        tx.type || "Debit"
      ];
    });

    autoTable(doc, {
      startY: 60,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [0, 64, 128], textColor: 255 },
    });

    doc.save("statement.pdf");
  };

  return (
    <div className="statement-container">
      {/* HEADER */}
      <div className="bank-header">
        <div className="bank-left">
          <h2>Download Statement</h2>
        </div>

        <div className="bank-menu">
          <Link to="/dashboard">Accounts</Link>
          <Link to="/dashboard/transfer">Transfers</Link>
          <Link to="/dashboard/bills">Bill Pay</Link>
          <Link to="/dashboard/services">Services</Link>
          <Link to="/dashboard/support">Support</Link>
        </div>

        <div className="bank-right">
          <span>Welcome, {userName} 👤</span>
        </div>
      </div>

      {/* ACCOUNT SUMMARY */}
      <div className="account-summary">
        <h2>Account Summary</h2>
        <p className="balance">₹{accountData.balance}</p>
        <p className="account-number">
          Account No: {accountNumber}
        </p>
      </div>

      {/* TABS */}
      <div className="tabs">
        <span
          className={activeTab === "transactions" ? "active" : ""}
          onClick={() => setActiveTab("transactions")}
        >
          Transactions
        </span>

        <span
          className={activeTab === "statements" ? "active" : ""}
          onClick={() => setActiveTab("statements")}
        >
          Statements
        </span>

        <span
          className={activeTab === "details" ? "active" : ""}
          onClick={() => setActiveTab("details")}
        >
          Account Details
        </span>
      </div>

      {/* TRANSACTIONS TAB */}
      {activeTab === "transactions" && (
        <div className="download-box">
          <h3>Transactions</h3>

          {transactions.length === 0 ? (
            <p>No transactions available</p>
          ) : (
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Name</th>
                  <th>Amount</th>
                  <th>Type</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((tx, i) => (
                  <tr key={i}>
                    {/* Display logic: Check if time exists */}
                    <td>
                      {tx.date && tx.date.includes(",")
                        ? tx.date
                        : `${tx.date}, 12:00:00 PM`}
                    </td>
                    <td>{tx.name || tx.biller}</td>
                    <td>₹{tx.amount}</td>
                    <td>{tx.type || "Debit"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* STATEMENTS TAB */}
      {activeTab === "statements" && (
        <div className="download-box">
          <h3>Download Statement</h3>

          <div className="form-row">
            <label>Select Statement Period:</label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="1month">Last 1 Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
            </select>
          </div>

          <button className="download-btn" onClick={handleDownloadPDF}>
            ⬇ Download PDF
          </button>
        </div>
      )}

      {/* ACCOUNT DETAILS TAB */}
      {activeTab === "details" && (
        <div className="download-box">
          <h3 style={{ borderBottom: "2px solid #003366", paddingBottom: "10px", marginBottom: "20px" }}>
            A/c Details
          </h3>

          <div className="details-grid">
            <div className="detail-row">
              <span className="label">A/C NICK NAME</span>
              <span className="value">Primary Account</span>
            </div>

            <div className="detail-row">
              <span className="label">A/C NO.</span>
              <span className="value" style={{ color: "#003366", fontWeight: "bold" }}>
                {accountNumber}
              </span>
            </div>

            <div className="detail-row">
              <span className="label">PRIMARY A/C HOLDER</span>
              <span className="value">{userName}</span>
            </div>

            <div className="detail-row">
              <span className="label">SCHEME DESCRIPTION</span>
              <span className="value">Easy Access Savings Account</span>
            </div>

            <div className="detail-row">
              <span className="label">DATE OF A/C OPENING</span>
              <span className="value">01/01/2023 10:30:00 AM</span>
            </div>

            <div className="detail-row">
              <span className="label">LAST LOGIN</span>
              <span className="value">{new Date().toLocaleString()}</span>
            </div>

            <div className="detail-row">
              <span className="label">A/C STATUS</span>
              <span className="value" style={{ color: "green", fontWeight: "bold" }}>
                ● Active
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DownloadStatement;