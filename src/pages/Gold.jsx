import React, { useState, useEffect } from "react";
import "./Gold.css";

function Gold() {
  const goldPricePerGram = 6500;

  const [formData, setFormData] = useState({
    name: "",
    account: "Savings",
    payment: "UPI",
    amount: "",
    remarks: ""
  });

  const [error, setError] = useState("");
  const [recentGold, setRecentGold] = useState([]);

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

  // ✅ FIX OLD DATA (TIME + NAME ISSUE)
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("goldInvestments")) || [];

    const updated = stored.map((item) => {
      return {
        ...item,

        // ✅ Fix date
        date: item.date?.includes(",")
          ? item.date
          : `${item.date}, 12:00 AM`,

        // ✅ Fix ALL old names
        name:
          !item.name ||
          item.name === "" ||
          item.name === "User" ||
          item.name === "Guest User"
            ? "Vanamadi Uma Suryavathi"
            : item.name
      };
    });

    localStorage.setItem("goldInvestments", JSON.stringify(updated));
    setRecentGold(updated);
  }, []);

  // ✅ Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Buy Gold
  const handleBuy = () => {
    if (!formData.name || !formData.amount || formData.amount <= 0) {
      setError("Please fill required fields");
      return;
    }

    if (formData.amount < 100) {
      setError("Minimum ₹100 required");
      return;
    }

    setError("");

    const grams = formData.amount / goldPricePerGram;

    const newGold = {
      date: getDateTime(),
      name: formData.name, // ✅ user input only
      amount: formData.amount,
      grams: grams.toFixed(3),
      price: goldPricePerGram,
      account: formData.account,
      payment: formData.payment,
      remarks: formData.remarks
    };

    const updatedGold = [newGold, ...recentGold];

    localStorage.setItem("goldInvestments", JSON.stringify(updatedGold));
    setRecentGold(updatedGold);

    // ✅ Save Transaction
    const newTransaction = {
      date: getDateTime(),
      name: "Gold Investment",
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

    alert(`✅ Bought ${grams.toFixed(3)}g gold`);

    // Reset form
    setFormData({
      name: "",
      account: "Savings",
      payment: "UPI",
      amount: "",
      remarks: ""
    });
  };

  return (
    <div className="gold-container">
      <h2>Digital Gold Investment</h2>

      <div className="gold-card">

        {/* LEFT */}
        <div className="gold-left">
          <h3>Live Gold Price</h3>
          <h1>₹{goldPricePerGram}</h1>
          <p>24K Pure Gold</p>
        </div>

        {/* CENTER */}
        <div className="gold-center">
          <div className="info-box">
            <h4>✔ Safe Investment</h4>
            <p>Stored in secure vaults</p>
          </div>

          <div className="info-box">
            <h4>✔ Instant Buy/Sell</h4>
            <p>Trade anytime</p>
          </div>

          <div className="info-box">
            <h4>✔ 100% Pure Gold</h4>
            <p>Certified 24K</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="gold-right">
          <h3>Invest in Gold</h3>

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
            <label>Amount ₹ *</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Min ₹100"
            />
          </div>

          {formData.amount > 0 && (
            <div className="gold-result">
              <p>You get</p>
              <h2>{(formData.amount / goldPricePerGram).toFixed(3)} g</h2>
            </div>
          )}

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

          <button className="buy-btn" onClick={handleBuy}>
            Invest Now
          </button>
        </div>
      </div>

      {/* HISTORY */}
      <div className="recent-gold">
        <h3>Transaction History</h3>

        {recentGold.length === 0 ? (
          <p>No data</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Gold</th>
              </tr>
            </thead>

            <tbody>
              {recentGold.map((item, i) => (
                <tr key={i}>
                  <td>{item.date}</td>
                  <td>{item.name}</td>
                  <td>₹{item.amount}</td>
                  <td>{item.grams} g</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Gold;