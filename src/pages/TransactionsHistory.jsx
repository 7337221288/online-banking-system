import React, { useEffect, useState } from "react";

function TransactionsHistory() {

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const storedTransactions = JSON.parse(localStorage.getItem("transactions")) || [];
    
    // ✅ FIX OLD DATA: Add time if missing (Logic added here)
    const fixedTransactions = storedTransactions.map((t) => {
      // If date exists but has no comma (meaning no time), add default time
      if (t.date && !t.date.includes(",")) {
        return {
          ...t,
          date: `${t.date}, 12:00:00 PM`
        };
      }
      return t;
    });

    setTransactions(fixedTransactions);
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p>No Transactions Yet</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Date & Time</th> {/* ✅ Header Changed */}
              <th>Name</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t, i) => (
              <tr key={i}>
                {/* ✅ Logic to display date properly handled in useEffect above */}
                <td>{t.date}</td>
                
                <td>{t.name}</td>
                
                <td style={{ color: t.type === "Credit" ? "green" : "red", fontWeight: "bold" }}>
                  {t.type}
                </td>
                
                <td>Rs {t.amount}</td>
                
                <td style={{ color: t.status === "Failed" ? "red" : "green", fontWeight: "bold" }}>
                  {t.status || "Success"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TransactionsHistory;