import React, { useState, useEffect } from "react";
import "./FD.css";

function FD() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    duration: "1",
    account: "Savings",
    payment: "UPI"
  });

  const [interestRate] = useState(6.5);
  const [error, setError] = useState("");
  const [recentFD, setRecentFD] = useState([]);

  // ✅ Function to get Date + Time (Formatted)
  const getDateTime = () => {
    const now = new Date();
    
    // Date part (e.g., 27/03/2026)
    const datePart = now.toLocaleDateString("en-IN");
    
    // Time part (e.g., 5:17:03 PM)
    const timePart = now.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });

    return `${datePart}, ${timePart}`;
  };

  // ✅ FIX OLD DATA
  useEffect(() => {
    // 1. Fix FD List
    const storedFD = JSON.parse(localStorage.getItem("fdInvestments")) || [];
    const updatedFD = storedFD.map((item) => {
      return {
        ...item,
        // If missing time, add default
        date: item.date?.includes(",") ? item.date : `${item.date}, 12:00:00 PM`,
        name: !item.name || item.name === "User" ? "Vanamadi Uma Suryavathi" : item.name
      };
    });
    localStorage.setItem("fdInvestments", JSON.stringify(updatedFD));
    setRecentFD(updatedFD);

    // 2. Fix Global Transactions (For PDF)
    const storedTxns = JSON.parse(localStorage.getItem("transactions")) || [];
    let needsUpdate = false;

    const updatedTxns = storedTxns.map((item) => {
      // If date exists but no time (no comma), fix it
      if (item.date && !item.date.includes(",")) {
        needsUpdate = true;
        return {
          ...item,
          date: `${item.date}, 12:00:00 PM` // Add default time
        };
      }
      return item;
    });

    if (needsUpdate) {
      localStorage.setItem("transactions", JSON.stringify(updatedTxns));
    }

  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const calculateMaturity = () => {
    if (!formData.amount) return 0;
    const principal = parseFloat(formData.amount);
    const time = parseFloat(formData.duration);
    const maturity = principal + (principal * interestRate * time) / 100;
    return maturity.toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.amount) {
      setError("Please fill required fields");
      return;
    }

    if (formData.amount < 1000) {
      setError("Minimum ₹1000 required");
      return;
    }

    setError("");

    const currentDateTime = getDateTime();

    const newFD = {
      date: currentDateTime,
      name: formData.name,
      amount: formData.amount,
      duration: formData.duration,
      interest: interestRate,
      maturity: calculateMaturity(),
      account: formData.account,
      payment: formData.payment
    };

    const updatedFD = [newFD, ...recentFD];
    localStorage.setItem("fdInvestments", JSON.stringify(updatedFD));
    setRecentFD(updatedFD);

    // ✅ Save to Global Transactions
    const newTransaction = {
      date: currentDateTime, // Contains Date + Time
      name: "Fixed Deposit",
      type: "Debit",
      amount: formData.amount,
      status: "Success"
    };

    const existing = JSON.parse(localStorage.getItem("transactions")) || [];
    localStorage.setItem(
      "transactions",
      JSON.stringify([newTransaction, ...existing])
    );

    alert("FD Investment Successful ✅");

    setFormData({
      name: "",
      amount: "",
      duration: "1",
      account: "Savings",
      payment: "UPI"
    });
  };

  return (
    <div className="fd-container">
      <h2>🏦 Fixed Deposit Investment</h2>

      <div className="fd-box">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </div>

          <div className="form-group">
            <label>Amount ₹ *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Min ₹1000"
            />
          </div>

          <div className="form-group">
            <label>Duration</label>
            <select
              name="duration"
              value={formData.duration}
              onChange={handleChange}
            >
              <option value="1">1 Year</option>
              <option value="2">2 Years</option>
              <option value="3">3 Years</option>
              <option value="5">5 Years</option>
            </select>
          </div>

          <div className="form-group">
            <label>Account</label>
            <select name="account" onChange={handleChange}>
              <option>Savings</option>
              <option>Current</option>
            </select>
          </div>

          <div className="form-group">
            <label>Payment</label>
            <select name="payment" onChange={handleChange}>
              <option>UPI</option>
              <option>Card</option>
              <option>Net Banking</option>
            </select>
          </div>

          <div className="form-group">
            <label>Interest Rate</label>
            <input value={`${interestRate}%`} readOnly />
          </div>

          <div className="result">
            <h3>Maturity Amount: ₹ {calculateMaturity()}</h3>
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="invest-btn">
            Confirm Investment
          </button>
        </form>
      </div>

      {/* HISTORY */}
      <div className="recent-fd">
        <h3>FD Transaction History</h3>

        {recentFD.length === 0 ? (
          <p>No data</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Duration</th>
                <th>Maturity</th>
              </tr>
            </thead>

            <tbody>
              {recentFD.map((fd, index) => (
                <tr key={index}>
                  <td>{fd.date}</td>
                  <td>{fd.name}</td>
                  <td>₹{fd.amount}</td>
                  <td>{fd.duration} yrs</td>
                  <td>₹{fd.maturity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default FD;