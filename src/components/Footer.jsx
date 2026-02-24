import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#1a1a1a",
        color: "#ffffff",
        padding: "60px 80px",
        marginTop: "50px"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap"
        }}
      >
        {/* Column 1 */}
        <div style={{ width: "220px" }}>
          <h3 style={{ marginBottom: "20px", color: "red" }}>
            Online Banking
          </h3>
          <p>
            Secure and reliable digital banking platform providing seamless
            financial services anytime, anywhere.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 style={{ color: "red" }}>Accounts</h4>
          <p>Savings Account</p>
          <p>Current Account</p>
          <p>Fixed Deposit</p>
          <p>Recurring Deposit</p>
        </div>

        {/* Column 3 */}
        <div>
          <h4 style={{ color: "red" }}>Loans</h4>
          <p>Personal Loan</p>
          <p>Home Loan</p>
          <p>Car Loan</p>
          <p>Business Loan</p>
        </div>

        {/* Column 4 */}
        <div>
          <h4 style={{ color: "red" }}>Support</h4>
          <p>Customer Service</p>
          <p>Help Center</p>
          <p>FAQs</p>
          <p>Contact Us</p>
        </div>

        {/* Column 5 */}
        <div>
          <h4 style={{ color: "red" }}>Contact</h4>
          <p>Email: support@onlinebank.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: Hyderabad, India</p>
        </div>
      </div>

      <hr style={{ margin: "40px 0", borderColor: "#444" }} />

      <div style={{ textAlign: "center", fontSize: "14px" }}>
        © 2025 Online Banking System | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;