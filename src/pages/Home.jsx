import React from "react";
import Footer from "../components/Footer";
import bank from "../assets/bank.jpg";
import Header from "../components/Header";
const Home = () => {
  return (
    <>
    <Header />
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
          scrollMarginTop: "140px"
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
          scrollMarginTop: "140px"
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
            scrollMarginTop: "140px"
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

     {/* Loans Section */}
<div
  id="loans"
  style={{
    padding: "100px 120px",
    backgroundColor: "#fff3e6",
    scrollMarginTop: "140px"
  }}
>
  <h2 style={{ textAlign: "center", color: "#b22222", marginBottom: "50px", fontSize: "36px" }}>
    Loan Services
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
    Our loan services are designed to support your personal and business aspirations. 
    Choose from a wide variety of loan options tailored to meet your specific financial goals.
  </p>

  <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "30px" }}>
    
    <div style={serviceCardStyle}>
      <h3>Home Loan</h3>
      <p>Make your dream home a reality with easy home loans.</p>
      <ul>
        <li>Loan amount: $50,000 - $500,000</li>
        <li>Interest rate: 7% per annum</li>
        <li>Flexible repayment options up to 30 years</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Vehicle Loan</h3>
      <p>Finance your car, bike, or commercial vehicle with attractive rates.</p>
      <ul>
        <li>Loan amount: $5,000 - $100,000</li>
        <li>Interest rate: 8% per annum</li>
        <li>Quick approval process</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Personal Loan</h3>
      <p>Flexible personal loans for your needs with minimal documentation.</p>
      <ul>
        <li>Loan amount: $1,000 - $50,000</li>
        <li>Interest rate: 10% per annum</li>
        <li>Quick approval & minimal documentation</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Education Loan</h3>
      <p>Invest in your future with loans for higher education.</p>
      <ul>
        <li>Loan amount: $5,000 - $100,000</li>
        <li>Flexible repayment options</li>
        <li>Low interest rates for students</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Business Loan</h3>
      <p>Grow your business with tailored loan solutions.</p>
      <ul>
        <li>Loan amount: $10,000 - $1,000,000</li>
        <li>Interest rate: 9% per annum</li>
        <li>Fast processing for SMEs and startups</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Loan Against Property</h3>
      <p>Leverage your property to meet financial requirements.</p>
      <ul>
        <li>Loan amount: $20,000 - $500,000</li>
        <li>Interest rate: 9.5% per annum</li>
        <li>Flexible repayment options</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Credit Card Loan</h3>
      <p>Get short-term funding against your credit card limit.</p>
      <ul>
        <li>Loan up to your card limit</li>
        <li>Interest rate: 12% per annum</li>
        <li>Easy repayment options</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Gold Loan</h3>
      <p>Quick loans by pledging gold ornaments.</p>
      <ul>
        <li>Loan up to 75% of gold value</li>
        <li>Low interest rate: 7-10%</li>
        <li>Instant disbursal</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Agriculture Loan</h3>
      <p>Support for farmers and agricultural projects.</p>
      <ul>
        <li>Loan for crops, equipment, and livestock</li>
        <li>Subsidized interest rates</li>
        <li>Flexible repayment cycles</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Construction Loan</h3>
      <p>Finance your construction projects with ease.</p>
      <ul>
        <li>Loan amount: $20,000 - $500,000</li>
        <li>Flexible tenure and interest rates</li>
        <li>Progressive disbursement options</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Consumer Durable Loan</h3>
      <p>Buy appliances and electronics with easy EMIs.</p>
      <ul>
        <li>Loan amount: $500 - $10,000</li>
        <li>Interest rate: 8-12% per annum</li>
        <li>Quick processing</li>
      </ul>
    </div>

    <div style={serviceCardStyle}>
      <h3>Overdraft / Cash Credit</h3>
      <p>Short-term credit for working capital needs.</p>
      <ul>
        <li>Loan limit based on account balance</li>
        <li>Flexible repayment</li>
        <li>Interest charged only on utilized amount</li>
      </ul>
    </div>
    
  </div>
</div>
      {/* 💳 Cards Section (NEWLY ADDED) */}
      <div
        id="cards"
        style={{
          padding: "100px 120px",
          backgroundColor: "#f9f9ff",
          scrollMarginTop: "140px"
        }}
      >
        <h2 style={{ textAlign: "center", color: "#1e3c72", marginBottom: "50px", fontSize: "36px" }}>
          Our Cards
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
  Explore our wide range of secure and convenient card solutions designed 
  to simplify your everyday transactions. From debit cards for instant access 
  to your funds, to credit cards with rewarding benefits and prepaid cards 
  for controlled spending, we provide flexible payment options to suit your lifestyle.
</p>

        <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "40px" }}>
          <div style={accountCardStyle}>
            <h3>Debit Card</h3>
            <p>Secure and easy access to your bank account anytime.</p>
            <ul>
              <li>Worldwide ATM access</li>
              <li>Contactless payments</li>
              <li>No annual charges</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Credit Card</h3>
            <p>Enjoy rewards and flexible payment options.</p>
            <ul>
              <li>Up to 45 days interest free</li>
              <li>Cashback & reward points</li>
              <li>Easy EMI facility</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Prepaid Card</h3>
            <p>Safe and controlled spending solution.</p>
            <ul>
              <li>Secure online shopping</li>
              <li>Easy reload options</li>
              <li>No bank account required</li>
            </ul>
          </div>
          {/* 🏢 Business Section (NEWLY ADDED) */}
      <div
        id="business"
        style={{
          padding: "100px 120px",
          backgroundColor: "#eef7ff",
          scrollMarginTop: "140px"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "50px",
            fontSize: "36px"
          }}
        >
          Business Banking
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
  Our Business Banking services are tailored to support startups, SMEs, and growing enterprises. 
  We provide flexible business accounts, quick loan approvals, merchant payment solutions, 
  and cash flow management tools to help your business operate smoothly and scale efficiently. 
  With dedicated support and secure digital banking, we empower businesses to grow confidently.
</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "40px"
          }}
        >
          <div style={accountCardStyle}>
            <h3>Business Account</h3>
            <p>Manage company transactions smoothly and securely.</p>
            <ul>
              <li>No minimum balance</li>
              <li>Unlimited transactions</li>
              <li>Dedicated relationship manager</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>SME Loans</h3>
            <p>Financial support to grow small and medium businesses.</p>
            <ul>
              <li>Quick approvals</li>
              <li>Flexible repayment</li>
              <li>Competitive interest rates</li>
            </ul>
          </div>

          <div style={accountCardStyle}>
            <h3>Merchant Services</h3>
            <p>Accept payments easily through POS & online gateways.</p>
            <ul>
              <li>UPI & Card payments</li>
              <li>Online payment gateway</li>
              <li>Secure transactions</li>
            </ul>
          </div>

    <div style={accountCardStyle}>
      <h3>Trade & International Services</h3>
      <p>Seamless international trade and transaction solutions.</p>
      <ul>
        <li>Import/export financing</li>
        <li>Global transaction support</li>
        <li>Foreign exchange services</li>
      </ul>
    </div>
    <div style={accountCardStyle}>
      <h3>Digital Business Services</h3>
      <p>Modern tools to manage payments and finances online.</p>
      <ul>
        <li>Online banking for businesses</li>
        <li>Merchant payment solutions</li>
        <li>Mobile app for business accounts</li>
      </ul>
    </div>
    <div style={accountCardStyle}>
      <h3>Treasury & Investment Services</h3>
      <p>Advanced financial solutions for corporate growth and investments.</p>
      <ul>
        <li>Cash flow management</li>
        <li>Investment advisory</li>
        <li>Corporate treasury services</li>
      </ul>
    </div>
 <div style={accountCardStyle}>
      <h3>Other Business Services</h3>
      <p>Additional support tailored for your enterprise needs.</p>
      <ul>
        <li>Payroll management</li>
        <li>Corporate insurance solutions</li>
        <li>Business advisory services</li>
      </ul>
    </div>
    <div style={accountCardStyle}>
      <h3>Business Card</h3>
      <p>Efficient corporate payment solutions for employees and executives.</p>
      <ul>
        <li>Expense management made easy</li>
        <li>Cashback & rewards for business spending</li>
        <li>Contactless and secure payments</li>
      </ul>
    </div>
     <div style={accountCardStyle}>
      <h3>Business Loans</h3>
      <p>Financial support to grow your business operations.</p>
      <ul>
        <li>Quick approvals</li>
        <li>Flexible repayment plans</li>
        <li>Competitive interest rates</li>
      </ul>
    </div>
                {/* 🏢 Corporate Section */}
      <div
        id="corporate"
        style={{
          padding: "100px 120px",
          backgroundColor: "#f4f9ff",
          scrollMarginTop: "140px"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "50px",
            fontSize: "36px"
          }}
        >
          Corporate Banking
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
  Our Corporate Banking division provides specialized financial solutions 
  designed for large enterprises and multinational organizations. We offer 
  structured financing, global trade services, treasury management, and 
  high-value transaction support to ensure operational efficiency and 
  sustainable business growth.
</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "40px"
          }}
        >
          {/* Corporate Accounts */}
          <div style={accountCardStyle}>
            
            <h3>Corporate Accounts</h3>
            
            <p>Advanced banking solutions for large enterprises.</p>

            <p>Client Satisfaction</p>
            <progress value="90" max="100" style={{ width: "100%" }} />

            <p>Transaction Speed</p>
            <progress value="85" max="100" style={{ width: "100%" }} />
            
          </div>

          {/* Project Financing */}
          <div style={accountCardStyle}>
            <h3>Project Financing</h3>
            <p>Funding support for large-scale infrastructure projects.</p>

            <p>Approval Rate</p>
            <progress value="80" max="100" style={{ width: "100%" }} />

            <p>Success Projects</p>
            <progress value="75" max="100" style={{ width: "100%" }} />
          </div>

          {/* Trade Services */}
          <div style={accountCardStyle}>
            <h3>Trade Services</h3>
            <p>Global trade and international transaction support.</p>

            <p>Global Reach</p>
            <progress value="95" max="100" style={{ width: "100%" }} />

            <p>Secure Transactions</p>
            <progress value="92" max="100" style={{ width: "100%" }} />
          </div>
        </div>
      </div>  
      {/* 📞 Customer Service Section */}
<div
  id="customer-service"
  style={{
    padding: "100px 120px",
    backgroundColor: "#f0f8ff",
    scrollMarginTop: "140px"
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
    Customer Service
  </h2>

  {/* Paragraph */}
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
    Our dedicated customer service team is available 24/7 to assist you with 
    account queries, loan support, transaction issues, and general banking assistance. 
    We are committed to delivering fast, secure, and reliable support to ensure 
    a smooth banking experience for every customer.
  </p>

  {/* Service Cards */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-around",
      flexWrap: "wrap",
      gap: "40px"
    }}
  >
    <div style={accountCardStyle}>
      <h3>24/7 Support</h3>
      <p>Round-the-clock assistance for all your banking needs.</p>
    </div>

    <div style={accountCardStyle}>
      <h3>Live Chat</h3>
      <p>Instant help through our secure online chat support.</p>
    </div>

    <div style={accountCardStyle}>
      <h3>Email Assistance</h3>
      <p>Quick response to your queries via email support.</p>
    </div>

    <div style={accountCardStyle}>
      <h3>Branch Support</h3>
      <p>Visit our nearest branch for personalized assistance.</p>
    </div>
  </div>
</div>
     {/* 📨 Contact Us Section */}
<div
  id="contact-us"
  style={{
    padding: "100px 120px",
    backgroundColor: "#f0f4f8",
    scrollMarginTop: "140px",
  }}
>
  <h2
    style={{
      textAlign: "center",
      color: "#1e3c72",
      marginBottom: "30px",
      fontSize: "36px",
    }}
  >
    Contact Us
  </h2>

  {/* Paragraph */}
  <p
    style={{
      maxWidth: "900px",
      margin: "auto",
      textAlign: "center",
      lineHeight: "1.8",
      fontSize: "18px",
      marginBottom: "60px",
    }}
  >
    Our team is always here to assist you. You can reach us via phone, email, or by visiting your nearest branch. 
    We prioritize your queries and strive to provide quick, reliable, and helpful support for all your banking needs.
  </p>
</div>      
        </div>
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