import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";

function TransferMoney({ onUpdate }) {

  const [formData, setFormData] = useState({
    fromAccount: "",
    beneficiary: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    holderName: "",
    amount: "",
    remarks: "",
    transferType: "",
    pin: ""
  });

  const [success, setSuccess] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // ✅ Load balance from localStorage
  const [balance, setBalance] = useState(
    JSON.parse(localStorage.getItem("balance")) || 50000
  );

  // ✅ Load data on page load
  useEffect(() => {
    const storedTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];

    const storedBalance =
      JSON.parse(localStorage.getItem("balance")) || 50000;

    const storedAccount =
      localStorage.getItem("accountNumber") || "";

    const storedType =
      localStorage.getItem("accountType") || "";

    setTransactions(storedTransactions);
    setBalance(storedBalance);

    setFormData((prev) => ({
      ...prev,
      accountNumber: storedAccount,
      fromAccount: storedType
    }));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ TRANSFER FUNCTION
  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(formData.amount);
    let status = "Success";
    let newBalance = balance;

    if (formData.pin !== "1234") {
      status = "Failed";
    } else if (amount > balance) {
      status = "Failed";
    }

    if (status === "Success") {
      newBalance = balance - amount;

      localStorage.setItem("balance", JSON.stringify(newBalance));
      localStorage.setItem("accountType", formData.fromAccount);
      localStorage.setItem("accountNumber", formData.accountNumber);
    }

    // ✅ UPDATED TRANSACTION STRUCTURE
    const newTransaction = {
      id: Date.now(),
      name: formData.beneficiary || "Transfer",
      amount: amount,
      type: "Debit",
      status: status,
      date: new Date().toLocaleString("en-IN"),
      description: "Money Transfer", // 🔥 important
      color: status === "Failed" ? "red" : "green"
    };

    const updatedTransactions = [newTransaction, ...transactions];

    setTransactions(updatedTransactions);
    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));

    if (status === "Success") {
      setBalance(newBalance);
      setSuccess(true);
    } else {
      alert(
        `Transaction Failed ❌ ${
          formData.pin !== "1234"
            ? "Incorrect PIN"
            : "Insufficient Balance"
        }`
      );
    }

    if (onUpdate) {
      onUpdate(updatedTransactions);
    }
  };

  // ✅ DOWNLOAD RECEIPT PDF
  const downloadReceipt = () => {
    const doc = new jsPDF();

    doc.text("ONLINE BANKING RECEIPT", 20, 20);
    doc.text(`From Account: ${formData.fromAccount}`, 20, 40);
    doc.text(`Beneficiary: ${formData.beneficiary}`, 20, 50);
    doc.text(`Account No: ${formData.accountNumber}`, 20, 60);
    doc.text(`Amount: ₹${formData.amount}`, 20, 70);
    doc.text(`Transfer Type: ${formData.transferType}`, 20, 80);
    doc.text(`Remarks: ${formData.remarks}`, 20, 90);
    doc.text(`Date: ${new Date().toLocaleString("en-IN")}`, 20, 110);
    doc.text(`TXN ID: TXN${Math.floor(Math.random() * 1000000)}`, 20, 120);

    doc.save("Receipt.pdf");
  };

  // ✅ SUCCESS PAGE
  if (success) {
    return (
      <div style={{ padding: "40px", background: "#dbeafe", minHeight: "100vh" }}>
        <div style={{ width: "450px", margin: "auto", background: "white", padding: "25px", borderRadius: "10px" }}>
          <h2>Transaction Successful ✅</h2>

          <p><b>From Account:</b> {formData.fromAccount}</p>
          <p><b>Beneficiary:</b> {formData.beneficiary}</p>
          <p><b>Amount:</b> ₹{formData.amount}</p>

          <button style={buttonStyle} onClick={downloadReceipt}>
            Download Receipt
          </button>
        </div>
      </div>
    );
  }

  // ✅ FORM UI
  return (
    <div style={{ padding: "40px", background: "#dbeafe", minHeight: "100vh" }}>
      <div style={{ width: "450px", margin: "auto", background: "white", padding: "25px", borderRadius: "10px" }}>
        <h2>Transfer Money</h2>

        <h3>Account Balance: ₹{balance}</h3>
        <p>Account Number: {formData.accountNumber}</p>
        <p>Account Type: {formData.fromAccount}</p>

        <form onSubmit={handleSubmit}>
          <select name="fromAccount" value={formData.fromAccount} onChange={handleChange} style={inputStyle} required>
            <option value="">Select Account</option>
            <option>Savings Account</option>
            <option>Current Account</option>
          </select>

          <input name="beneficiary" placeholder="Beneficiary Name" style={inputStyle} onChange={handleChange} required />
          <input name="accountNumber" value={formData.accountNumber} placeholder="Account Number" style={inputStyle} onChange={handleChange} required />
          <input name="ifsc" placeholder="IFSC Code" style={inputStyle} onChange={handleChange} required />
          <input name="bankName" placeholder="Bank Name" style={inputStyle} onChange={handleChange} required />
          <input name="holderName" placeholder="Account Holder Name" style={inputStyle} onChange={handleChange} required />
          <input type="number" name="amount" placeholder="Enter Amount" style={inputStyle} onChange={handleChange} required />
          <input name="remarks" placeholder="Remarks" style={inputStyle} onChange={handleChange} />

          <select name="transferType" onChange={handleChange} style={inputStyle} required>
            <option value="">Transfer Type</option>
            <option>IMPS</option>
            <option>NEFT</option>
            <option>RTGS</option>
          </select>

          <input type="password" name="pin" placeholder="Transaction PIN" style={inputStyle} onChange={handleChange} required />

          <button type="submit" style={buttonStyle}>
            Confirm Transfer
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#003366",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default TransferMoney;