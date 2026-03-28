import React, { useState, useEffect } from "react";
import "./SIP.css";

function SIP() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    years: "",
    account: "Savings",
    payment: "UPI",
    remarks: ""
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [recentSIP, setRecentSIP] = useState([]);

  const rate = 12;

  const getDateTime = () => {
    return new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("sipInvestments")) || [];

    const updated = stored.map((item) => ({
      ...item,
      date: item.date?.includes(",")
        ? item.date
        : `${item.date}, 12:00 AM`,
      investor:
        !item.investor || item.investor === "User"
          ? "Vanamadi Uma Suryavathi"
          : item.investor
    }));

    localStorage.setItem("sipInvestments", JSON.stringify(updated));
    setRecentSIP(updated);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const calculateSIP = () => {
    if (!formData.amount || !formData.years) {
      setError("Enter amount & years");
      return;
    }

    setError("");

    const monthlyRate = rate / 12 / 100;
    const months = formData.years * 12;

    const futureValue =
      formData.amount *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate);

    setResult(futureValue.toFixed(0));
  };

  const handleInvest = () => {
    if (!formData.name || !result) {
      setError("Fill all fields");
      return;
    }

    const newSIP = {
      date: getDateTime(),
      investor: formData.name,
      amount: formData.amount,
      years: formData.years,
      futureValue: result,
      account: formData.account,
      payment: formData.payment,
      remarks: formData.remarks
    };

    const updated = [newSIP, ...recentSIP];

    localStorage.setItem("sipInvestments", JSON.stringify(updated));
    setRecentSIP(updated);

    alert("SIP Started ✅");

    setFormData({
      name: "",
      amount: "",
      years: "",
      account: "Savings",
      payment: "UPI",
      remarks: ""
    });

    setResult(null);
  };

  return (
    <div className="content">
      <div className="sip-container">
        <h2>📊 SIP Investment</h2>

        <div className="sip-card">

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="number"
            name="amount"
            placeholder="Monthly Amount ₹"
            value={formData.amount}
            onChange={handleChange}
          />

          <input
            type="number"
            name="years"
            placeholder="Years"
            value={formData.years}
            onChange={handleChange}
          />

          <select name="account" onChange={handleChange}>
            <option>Savings</option>
            <option>Current</option>
          </select>

          <select name="payment" onChange={handleChange}>
            <option>UPI</option>
            <option>Card</option>
            <option>Net Banking</option>
          </select>

          <input
            type="text"
            name="remarks"
            placeholder="Remarks"
            value={formData.remarks}
            onChange={handleChange}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={calculateSIP}>
            Calculate
          </button>

          {result && (
            <>
              <h3>Future Value: ₹{result}</h3>

              <button onClick={handleInvest} className="invest-btn">
                Start SIP
              </button>
            </>
          )}
        </div>

        {/* HISTORY */}
        <div className="recent-sip">
          <h3>Transaction History</h3>

          {recentSIP.length === 0 ? (
            <p>No data</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Date & Time</th>
                  <th>Name</th>
                  <th>Monthly</th>
                  <th>Years</th>
                  <th>Future</th>
                </tr>
              </thead>

              <tbody>
                {recentSIP.map((sip, i) => (
                  <tr key={i}>
                    <td>{sip.date}</td>
                    <td>{sip.investor}</td>
                    <td>₹{sip.amount}</td>
                    <td>{sip.years}</td>
                    <td>₹{sip.futureValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default SIP;