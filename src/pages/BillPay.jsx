import React, { useState, useEffect } from "react";
import { accountData } from "../data/account";

function BillPay() {
  const [formData, setFormData] = useState({
    biller: "",
    customerId: "", 
    amount: "",
    paymentMode: "UPI",
    operator: "", // ✅ New Field for SIM/DTH Board
    remark: ""
  });

  const [errors, setErrors] = useState({});
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [balance, setBalance] = useState(0);

  // ✅ Account Number Logic
  const accountNumber = `${accountData.number}12`;

  // ✅ Load Balance & Transactions
  useEffect(() => {
    // 1. Get Balance (Strict check)
    const storedBal = localStorage.getItem("balance");
    
    // If balance exists in storage, use it. Else use default.
    if (storedBal) {
      setBalance(JSON.parse(storedBal));
    } else {
      setBalance(accountData.balance);
      localStorage.setItem("balance", JSON.stringify(accountData.balance));
    }

    // 2. Get Transactions
    const txns = JSON.parse(localStorage.getItem("transactions")) || [];
    setRecentTransactions(txns);
  }, []);

  const billers = [
    { name: "Mobile Recharge", icon: "📱" },
    { name: "DTH", icon: "📺" },
    { name: "Electricity", icon: "💡" },
    { name: "Water", icon: "🚰" },
    { name: "Gas", icon: "🔥" },
    { name: "Credit Card", icon: "💳" },
    { name: "Loan EMI", icon: "🏦" },
    { name: "Insurance", icon: "🛡️" },
    { name: "Landline", icon: "☎️" },
  ];

  // ✅ Operators List based on Biller
  const getOperators = () => {
    if (formData.biller === "Mobile Recharge") {
      return ["Jio", "Airtel", "Vi", "BSNL", "MTNL"];
    }
    if (formData.biller === "DTH") {
      return ["Tata Play", "Dish TV", "Airtel DTH", "d2h", "Sun Direct"];
    }
    if (formData.biller === "Electricity") {
      return ["APSPDCL", "TSSPDCL", "NSEPCL", "BESCOM", "MSEB"];
    }
    return [];
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.biller) newErrors.biller = "Select a Biller";

    if (formData.biller === "Mobile Recharge") {
      if (!formData.customerId || formData.customerId.length !== 10) {
        newErrors.customerId = "Enter valid 10-digit Mobile Number";
      }
    } else if (formData.biller) {
      if (!formData.customerId) newErrors.customerId = "Enter Required ID";
    }

    // Validate Operator if applicable
    if ((formData.biller === "Mobile Recharge" || formData.biller === "DTH" || formData.biller === "Electricity") && !formData.operator) {
      newErrors.operator = "Select Operator";
    }

    if (!formData.amount || formData.amount <= 0)
      newErrors.amount = "Enter valid Amount";
      
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;

    const amount = Number(formData.amount);

    if (amount > balance) {
      alert("Insufficient Balance ❌");
      return;
    }

    const newBalance = balance - amount;

    // Construct Name (Include Operator if selected)
    let txnName = formData.customerId;
    if (formData.operator) {
      txnName = `${formData.operator} - ${formData.customerId}`;
    }
    
    const finalName = formData.biller + " (" + txnName + ")";

    const newTxn = {
      id: "TXN" + Date.now(),
      name: finalName,
      amount: amount,
      type: "Debit",
      status: "Success",
      mode: formData.paymentMode,
      date: new Date().toLocaleString("en-IN"),
    };

    const updatedTxns = [newTxn, ...recentTransactions];

    setRecentTransactions(updatedTxns);
    setBalance(newBalance);

    // ✅ Update Storage & State
    localStorage.setItem("transactions", JSON.stringify(updatedTxns));
    localStorage.setItem("balance", JSON.stringify(newBalance));
    
    // Update global object just in case
    accountData.balance = newBalance;

    setFormData({
      biller: "",
      customerId: "",
      amount: "",
      paymentMode: "UPI",
      operator: "",
      remark: ""
    });

    alert(
      `✅ Payment Successful\n\n₹${amount} paid to ${finalName}\nTxn ID: ${newTxn.id}`
    );
  };

  const getInputLabel = () => {
    if (formData.biller === "Mobile Recharge") return "Mobile Number";
    if (formData.biller === "DTH") return "Customer ID";
    if (formData.biller === "Credit Card") return "Card Number";
    if (formData.biller === "Loan EMI") return "Loan Account Number";
    if (formData.biller === "Insurance") return "Policy Number";
    if (formData.biller === "Landline") return "Landline Number";
    return "Consumer ID / Account ID";
  };

  const getOperatorLabel = () => {
    if (formData.biller === "Mobile Recharge") return "Select Operator (SIM)";
    if (formData.biller === "DTH") return "Select DTH Provider";
    if (formData.biller === "Electricity") return "Select Electricity Board";
    return "Select Provider";
  };

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "#003366" }}>Bill Pay & Recharges</h1>

      {/* ✅ ACCOUNT SUMMARY - Matches Dashboard Exactly */}
      <div style={{ background: "#eef3f9", padding: "20px", borderRadius: "10px", marginBottom: "20px", borderLeft: "5px solid #003366" }}>
        <h3 style={{ marginTop: "0", color: "#003366" }}>Account Summary</h3>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span style={{ fontSize: "16px", color: "#555" }}>Available Balance</span>
          {/* ✅ This will now show exact Dashboard balance */}
          <span style={{ fontSize: "20px", fontWeight: "bold", color: "#003366" }}>₹{balance}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "16px", color: "#555" }}>Account Number</span>
          <span style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>{accountNumber}</span>
        </div>
      </div>

      {/* Billers Grid */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", marginBottom: "20px" }}>
        <h3>Popular Billers</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", marginTop: "15px" }}>
          {billers.map((b, i) => (
            <div
              key={i}
              onClick={() => setFormData({ ...formData, biller: b.name, customerId: "", operator: "" })}
              style={{
                border: formData.biller === b.name ? "2px solid #003366" : "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                textAlign: "center",
                cursor: "pointer",
                background: formData.biller === b.name ? "#f0f4ff" : "#fff"
              }}
            >
              <div style={{ fontSize: "24px" }}>{b.icon}</div>
              <div style={{ fontSize: "14px", marginTop: "5px", fontWeight: "500" }}>{b.name}</div>
            </div>
          ))}
        </div>
        {errors.biller && <p style={{ color: "red", marginTop: "10px" }}>{errors.biller}</p>}
      </div>

      {/* Dynamic Form */}
      {formData.biller && (
        <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
          <h3>Pay {formData.biller} Bill</h3>

          {/* ✅ 1. Operator Dropdown (For Mobile, DTH, Electricity) */}
          {["Mobile Recharge", "DTH", "Electricity"].includes(formData.biller) && (
            <>
              <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                {getOperatorLabel()}
              </label>
              <select
                value={formData.operator}
                onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
                style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
              >
                <option value="">Select</option>
                {getOperators().map((op, i) => (
                  <option key={i} value={op}>{op}</option>
                ))}
              </select>
              {errors.operator && <span style={{ color: "red", fontSize: "12px" }}>{errors.operator}</span>}
            </>
          )}

          {/* 2. ID / Number Field */}
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px", marginTop: "15px" }}>
            {getInputLabel()}
          </label>
          <input
            type="text"
            placeholder={`Enter ${getInputLabel()}`}
            value={formData.customerId}
            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
          {errors.customerId && <span style={{ color: "red", fontSize: "12px" }}>{errors.customerId}</span>}

          {/* 3. Amount Field */}
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px", marginTop: "15px" }}>Amount</label>
          <input
            type="number"
            placeholder="Enter Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
          {errors.amount && <span style={{ color: "red", fontSize: "12px" }}>{errors.amount}</span>}

          {/* 4. Payment Mode */}
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px", marginTop: "15px" }}>Payment Mode</label>
          <select
            value={formData.paymentMode}
            onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
            style={{ width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option>UPI</option>
            <option>Debit Card</option>
            <option>Net Banking</option>
          </select>

          <button
            onClick={handlePay}
            style={{
              width: "100%", padding: "12px", background: "#003366", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "16px", fontWeight: "bold"
            }}
          >
            Pay Now
          </button>
        </div>
      )}

      {/* Transactions Table */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px" }}>
        <h3>Recent Transactions</h3>

        {recentTransactions.length === 0 ? (
          <p>No transactions</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #eee", textAlign: "left" }}>
                <th style={{ padding: "10px" }}>Date & Time</th>
                <th style={{ padding: "10px" }}>Name</th>
                <th style={{ padding: "10px" }}>Amount</th>
                <th style={{ padding: "10px" }}>Type</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((t, i) => {
                 let displayDate = t.date;
                 if (t.date && !t.date.includes(",")) {
                   displayDate = `${t.date}, 12:00:00 PM`;
                 }

                 return (
                  <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                    <td style={{ padding: "10px" }}>{displayDate}</td>
                    <td style={{ padding: "10px" }}>{t.name}</td>
                    <td style={{ padding: "10px", color: t.type === "Credit" ? "green" : "red" }}>
                      ₹{t.amount}
                    </td>
                    <td style={{ padding: "10px" }}>{t.type}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default BillPay;