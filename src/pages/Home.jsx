import React from "react";
import Footer from "../components/Footer";
import bank from "../assets/bank.jpg";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        style={{
          height: "90vh",
          backgroundImage: `url(${bank})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          paddingLeft: "80px",
          color: "white"
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <h1 style={{ fontSize: "50px", marginBottom: "20px" }}>
            Welcome to Online Banking
          </h1>
          <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
            Manage your finances securely and conveniently anytime, anywhere.
            Experience smart, simple, and secure digital banking services.
          </p>
        </div>
      </div>

      {/* Personal Banking Section */}
      <div
        id="personal"
        style={{
          padding: "100px 120px",
          backgroundColor: "#e6f2ff",
          scrollMarginTop: "140px" // increased offset for header
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "30px",
            fontSize: "36px"
          }}
        >
          Personal Banking
        </h2>

        <p
          style={{
            maxWidth: "900px",
            margin: "auto",
            textAlign: "center",
            lineHeight: "1.8",
            fontSize: "18px",
            marginBottom: "60px"
          }}
        >
          Our Personal Banking solutions are designed to help individuals
          manage their daily finances with ease. From secure savings accounts
          to seamless digital payments, we ensure a safe and convenient banking
          experience for you and your family.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "40px"
          }}
        >
          <div style={{ width: "250px" }}>
            <h3 style={{ color: "#b22222" }}>Savings Account</h3>
            <p>Grow your money with competitive interest rates and secure deposits.</p>
          </div>

          <div style={{ width: "250px" }}>
            <h3 style={{ color: "#b22222" }}>Current Account</h3>
            <p>Perfect for everyday transactions with easy access and transfers.</p>
          </div>

          <div style={{ width: "250px" }}>
            <h3 style={{ color: "#b22222" }}>Debit & Credit Cards</h3>
            <p>Shop, pay bills, and withdraw cash securely anytime, anywhere.</p>
          </div>

          <div style={{ width: "250px" }}>
            <h3 style={{ color: "#b22222" }}>Online & Mobile Banking</h3>
            <p>24/7 access to your accounts, instant fund transfers, and bill payments.</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "70px",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "10px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}
        >
          <h3 style={{ textAlign: "center", color: "#1e3c72", marginBottom: "20px" }}>
            Why Choose Our Personal Banking?
          </h3>

          <ul style={{ lineHeight: "2", fontSize: "16px" }}>
            <li>✔ High-level security & data protection</li>
            <li>✔ Instant money transfers</li>
            <li>✔ Easy loan approvals</li>
            <li>✔ 24/7 dedicated customer support</li>
            <li>✔ User-friendly mobile banking app</li>
          </ul>
        </div>
      </div>

      {/* About Us Section */}
      <div
        id="about-us"
        style={{
          padding: "100px 120px",
          backgroundColor: "#f0f4f8",
          scrollMarginTop: "140px" // increased offset
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "30px",
            fontSize: "36px"
          }}
        >
          About Us
        </h2>

        <p
          style={{
            maxWidth: "900px",
            margin: "auto",
            textAlign: "center",
            lineHeight: "1.8",
            fontSize: "18px",
            marginBottom: "40px"
          }}
        >
          Online Banking is dedicated to providing secure, fast, and reliable digital banking solutions.
          Our mission is to simplify financial management and empower individuals and businesses to achieve
          their financial goals with confidence.
        </p>

        {/* Mission, Vision, Values */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "40px",
            marginTop: "40px"
          }}
        >
          <div style={cardStyle}>
            <h3 style={{ color: "#b22222" }}>Our Mission</h3>
            <p>
              Provide safe, convenient, and innovative banking services that simplify financial management for everyone.
            </p>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#b22222" }}>Our Vision</h3>
            <p>
              Become the most trusted digital banking platform, empowering customers with seamless financial experiences.
            </p>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#b22222" }}>Our Values</h3>
            <p>Security, Transparency, Innovation, Customer Satisfaction, and Reliability.</p>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div
        style={{
          padding: "80px 100px",
          backgroundColor: "#f5f5f5",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#b22222", marginBottom: "40px" }}>
          Our Services
        </h2>

        {/* Accounts Section Expanded */}
        <div
          id="accounts"
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "30px",
            marginBottom: "50px",
            scrollMarginTop: "140px" // increased offset
          }}
        >
          {/* Account Cards */}
          <div style={accountCardStyle}>
            <h3>Savings Account</h3>
            <p>Securely save your money while earning competitive interest rates.</p>
            <ul>
              <li>Minimum balance: $500</li>
              <li>Interest rate: 4% per annum</li>
              <li>Free online banking & mobile app</li>
              <li>ATM withdrawals worldwide</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Current Account</h3>
            <p>Ideal for daily transactions and business needs.</p>
            <ul>
              <li>No minimum balance requirement</li>
              <li>Unlimited fund transfers</li>
              <li>Cheque book facility</li>
              <li>24/7 online banking access</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Fixed Deposit</h3>
            <p>Grow your savings with fixed-term deposits and higher interest rates.</p>
            <ul>
              <li>Flexible tenure: 6 months to 5 years</li>
              <li>Interest rate up to 6.5% per annum</li>
              <li>Auto-renewal options available</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Recurring Deposit</h3>
            <p>Save small amounts monthly and earn interest on your deposits.</p>
            <ul>
              <li>Monthly installments from $50</li>
              <li>Flexible tenure: 6 months to 5 years</li>
              <li>Higher interest rates than savings account</li>
            </ul>
          </div>
        </div>

        {/* Other Services */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "30px"
          }}
        >
          <div style={serviceCardStyle}>
            <h3>Loans</h3>
            <p>Personal, Home & Business Loans</p>
          </div>

          <div style={serviceCardStyle}>
            <h3>Cards</h3>
            <p>Debit & Credit Cards</p>
          </div>

          <div style={serviceCardStyle}>
            <h3>Online Payments</h3>
            <p>Fast & Secure Transfers</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

// Card style used in About Us
const cardStyle = {
  width: "280px",
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
};

// Account Cards
const accountCardStyle = {
  width: "260px",
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  textAlign: "left"
};

// Other Services Cards
const serviceCardStyle = {
  width: "200px",
  backgroundColor: "#fff",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  textAlign: "center"
};

export default Home;