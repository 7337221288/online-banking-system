import React, { useState, useEffect } from "react";
import "./MutualFunds.css";

function MutualFunds() {
  const [selectedFund, setSelectedFund] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    account: "Savings",
    payment: "UPI",
    remarks: ""
  });

  const [error, setError] = useState("");
  const [recentInvestments, setRecentInvestments] = useState([]);

  // ✅ Date + Time
  const getDateTime = () => {
    return new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  // ✅ FIX OLD DATA (Fund + Units + Name + Time)
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("mfInvestments")) || [];

    const updated = stored.map((item) => {
      const fundName = item.fund || item.name || "Unknown Fund";
      const nav = item.nav || 100;
      const amount = parseFloat(item.amount || 0);

      return {
        ...item,

        // ✅ Fix Date + Time
        date: item.date?.includes(",")
          ? item.date
          : `${item.date}, 12:00 AM`,

        // ✅ Fix Name
        investor:
          !item.investor ||
          item.investor === "" ||
          item.investor === "User" ||
          item.investor === "Guest User"
            ? "Vanamadi Uma Suryavathi"
            : item.investor,

        // ✅ Fix Fund
        fund: fundName,

        // ✅ Fix Units
        units:
          item.units ||
          (amount && nav
            ? (amount / nav).toFixed(3)
            : "0.000")
      };
    });

    localStorage.setItem("mfInvestments", JSON.stringify(updated));
    setRecentInvestments(updated);
  }, []);

  const funds = [
    { id: 1, name: "HDFC Top 100 Fund", nav: 825.45, returns: "12% (1Y)" },
    { id: 2, name: "SBI Bluechip Fund", nav: 68.12, returns: "10% (1Y)" },
    { id: 3, name: "ICICI Prudential Tech Fund", nav: 145.78, returns: "15% (1Y)" }
  ];

  // ✅ Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ INVEST
  const handleInvest = () => {
    if (!formData.name || !formData.amount) {
      setError("Please fill required fields");
      return;
    }

    if (formData.amount < 500) {
      setError("Minimum ₹500 required");
      return;
    }

    setError("");

    const units = (formData.amount / selectedFund.nav).toFixed(3);

    const newInvestment = {
      date: getDateTime(),
      investor: formData.name,
      fund: selectedFund.name,
      amount: formData.amount,
      nav: selectedFund.nav,
      units: units,
      account: formData.account,
      payment: formData.payment,
      remarks: formData.remarks
    };

    const updated = [newInvestment, ...recentInvestments];

    localStorage.setItem("mfInvestments", JSON.stringify(updated));
    setRecentInvestments(updated);

    // ✅ Save transaction
    const newTransaction = {
      date: getDateTime(),
      name: `MF - ${selectedFund.name}`,
      type: "Debit",
      amount: formData.amount,
      status: "Success"
    };

    const existing =
      JSON.parse(localStorage.getItem("transactions")) || [];

    localStorage.setItem(
      "transactions",
      JSON.stringify([newTransaction, ...existing])
    );

    alert(`₹${formData.amount} invested in ${selectedFund.name} ✅`);

    // Reset
    setFormData({
      name: "",
      amount: "",
      account: "Savings",
      payment: "UPI",
      remarks: ""
    });

    setSelectedFund(null);
  };

  return (
    <div className="mf-container">
      <h2>📈 Mutual Funds</h2>
      <p>Invest in top performing funds</p>

      {/* ===== FUND LIST ===== */}
      <div className="mf-grid">
        {funds.map((fund) => (
          <div key={fund.id} className="mf-card">
            <h3>{fund.name}</h3>
            <p>NAV: ₹{fund.nav}</p>
            <p>Returns: {fund.returns}</p>

            <button onClick={() => setSelectedFund(fund)}>
              Invest
            </button>
          </div>
        ))}
      </div>

      {/* ===== INVEST FORM ===== */}
      {selectedFund && (
        <div className="invest-box">
          <h3>Invest in {selectedFund.name}</h3>

          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Amount ₹ *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>

          {formData.amount > 0 && (
            <div className="result">
              <p>Units</p>
              <h3>{(formData.amount / selectedFund.nav).toFixed(3)}</h3>
            </div>
          )}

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
            <label>Remarks</label>
            <input
              type="text"
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button onClick={handleInvest}>
            Confirm Investment
          </button>
        </div>
      )}

      {/* ===== HISTORY ===== */}
      <div className="recent-investments">
        <h3>Transaction History</h3>

        {recentInvestments.length === 0 ? (
          <p>No investments yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Name</th>
                <th>Fund</th>
                <th>Amount</th>
                <th>Units</th>
              </tr>
            </thead>

            <tbody>
              {recentInvestments.map((inv, index) => (
                <tr key={index}>
                  <td>{inv.date}</td>
                  <td>{inv.investor}</td>
                  <td>{inv.fund}</td>
                  <td>₹{inv.amount}</td>
                  <td>{inv.units}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MutualFunds;