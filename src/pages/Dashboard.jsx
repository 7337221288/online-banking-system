import React, { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { accountData } from "../data/account";
import "./Dashboard.css";

function Dashboard() {
  const { isDownloadPage } = useOutletContext() || {};

  const userName = localStorage.getItem("userName") || "User";
  const lastLogin = new Date().toLocaleString();

  const [showAll, setShowAll] = useState(false);
  const [transactions, setTransactions] = useState([]);

  const balance = accountData.balance;
  
  // ✅ Account Number with "12" at the end
  const accountNumber = `${accountData.number}12`; 
  
  const accountType = "Savings";

  // ✅ Notification Function
  const addNotification = (message, type = "info") => {
    const old = JSON.parse(localStorage.getItem("notifications")) || [];

    const newNotification = {
      id: Date.now(),
      message,
      type,
      time: new Date().toLocaleString(),
      read: false
    };

    localStorage.setItem(
      "notifications",
      JSON.stringify([newNotification, ...old])
    );
  };

  useEffect(() => {
    const storedTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];

    setTransactions(storedTransactions);

    // ✅ Generate Notifications
    const existing =
      JSON.parse(localStorage.getItem("notifications")) || [];

    if (storedTransactions.length > 0 && existing.length === 0) {
      storedTransactions.forEach((t) => {
        if (t.status === "Success" || !t.status) {
          if (t.type === "Credit") {
            addNotification(`₹${t.amount} credited successfully`, "success");
          } else if (t.type === "Debit") {
            addNotification(`₹${t.amount} debited`, "warning");
          }
        } else {
          addNotification(`Transaction failed: ₹${t.amount}`, "error");
        }
      });
    }
  }, []);

  const visibleTransactions = showAll
    ? transactions
    : transactions.slice(0, 5);

  // Running Balance Logic
  const finalTransactions = (() => {
    const txns = [...visibleTransactions];
    let totalEffect = 0;

    txns.forEach((t) => {
      if (t.status === "Success" || !t.status) {
        if (t.type === "Credit") totalEffect += Number(t.amount || 0);
        if (t.type === "Debit") totalEffect -= Number(t.amount || 0);
      }
    });

    let runningBalance = balance - totalEffect;
    const oldestToNewest = [...txns].reverse();

    const calculated = oldestToNewest.map((t) => {
      if (t.status === "Success" || !t.status) {
        if (t.type === "Credit") runningBalance += Number(t.amount || 0);
        if (t.type === "Debit") runningBalance -= Number(t.amount || 0);
      }
      return { ...t, runningBalance };
    });

    return calculated.reverse();
  })();

  return (
    <div className="main">
      <div className="dashboard-container">

        {!isDownloadPage && (
          <div className="top-row">
            <h2>Welcome 👋 {userName}</h2>
            <p>Last Login: {lastLogin}</p>
          </div>
        )}

        {/* Account */}
        <div className="account-card-new">
          <div>
            <h3>🏦 Account Summary</h3>
            <h1>₹ {balance}</h1>
            <p>Account No: {accountNumber}</p>
          </div>
          <div>
            <p><strong>Type:</strong> {accountType}</p>
            <p><span className="status">● Active</span></p>
          </div>
        </div>

        {/* Actions */}
        {!isDownloadPage && (
          <div className="actions-grid">
            {/* ✅ CHANGE: Removed "/" to make paths relative. This keeps the Layout (Header) intact. */}
            <Link to="transfer" className="action-card">Transfer</Link>
            <Link to="transactions" className="action-card">History</Link>
            <Link to="loan" className="action-card">Loan</Link>
            <Link to="cards" className="action-card">Cards</Link>
            <Link to="add-beneficiary" className="action-card">Beneficiary</Link>
            
            {/* ✅ NEW BUTTONS - Connected to App.js routes */}
            <Link to="bills" className="action-card">Bills</Link>
            <Link to="services" className="action-card">Services</Link>
            
            <Link to="download-statement" className="action-card">Download</Link>
          </div>
        )}

        {/* Transactions */}
        <div className="transactions-card">
          <div className="card-header">
            <h3>Recent Transactions</h3>
            <button onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Less" : "View All"}
            </button>
          </div>

          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Total Balance</th>
              </tr>
            </thead>

            <tbody>
              {finalTransactions.length === 0 ? (
                <tr>
                  <td colSpan="6">No Transactions</td>
                </tr>
              ) : (
                finalTransactions.map((t, i) => (
                  <tr key={i}>
                    <td>{t.date}</td>
                    <td>{t.name}</td>
                    <td>{t.type}</td>
                    <td>₹{t.amount}</td>
                    <td>{t.status || "Success"}</td>
                    <td>₹{t.runningBalance}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;