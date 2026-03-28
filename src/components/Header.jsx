import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 Universal Scroll Function
  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      // Navigate to home first if not on home
      navigate("/");
      // Delay to allow DOM to load
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        backgroundColor: "#87CEEB",
        padding: "15px 40px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <div
          style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          <div style={{ fontSize: "32px", marginRight: "10px" }}>🏦</div>
          <h2 style={{ color: "#b22222", margin: 0 }}>Online Banking</h2>
        </div>

        {/* Navigation Menu */}
        <nav>
          <ul
            style={{
              display: "flex",
              listStyle: "none",
              gap: "20px",
              alignItems: "center",
              margin: 0,
            }}

          ><li style={navItemStyle} onClick={() => navigate("/")}
>
            Home
             </li>
            <li style={navItemStyle} onClick={() => scrollToSection("about-us")}>
              About Us
            </li>
            <li style={navItemStyle} onClick={() => scrollToSection("accounts")}>
              Accounts
            </li>
            <li style={navItemStyle} onClick={() => scrollToSection("loans")}>
              Loans
            </li>
            <li style={navItemStyle} onClick={() => scrollToSection("cards")}>
              Cards
            </li> 
            <li style={navItemStyle} onClick={() => scrollToSection("personal")}>
              Personal
            </li>
            <li style={navItemStyle} onClick={() => scrollToSection("business")}>
              Business
            </li>
             <li style={navItemStyle} onClick={() => scrollToSection("corporate")}>
              Corporate
             </li>
            <li style={navItemStyle} onClick={() => scrollToSection("customer-service")}> 
              Customer Service
              </li>
            <li style={navItemStyle} onClick={() => scrollToSection("contact-us")}>
              Contact Us</li>

            {/* Register Button */}
            <li>
              <button onClick={() => navigate("/register")} style={registerBtn}>
                Register
              </button>
            </li>

            {/* Login Button */}
            <li>
              <button onClick={() => navigate("/login")} style={loginBtn}>
                Login
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

// Styles
const navItemStyle = {
  cursor: "pointer",
  fontWeight: "500",
  transition: "color 0.3s",
};

const registerBtn = {
  padding: "8px 15px",
  backgroundColor: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  transition: "background-color 0.3s",
};

const loginBtn = {
  padding: "8px 15px",
  backgroundColor: "#b22222",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  transition: "background-color 0.3s",
};

export default Header;