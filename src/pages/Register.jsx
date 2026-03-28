import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [step, setStep] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const [errors, setErrors] = useState({});
  const [showTerms, setShowTerms] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    account: "",
    customerId: "",
    card: "",
    expiry: "",
    pin: "",
    otp: "",
    username: "",
    password: "",
    confirmPassword: "",
    txnPin: "",
    question: "",
    answer: "",
    terms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // ✅ VALIDATION
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.account.trim()) newErrors.account = "Required";
      if (!formData.customerId.trim()) newErrors.customerId = "Required";
    }

    if (step === 2) {
      if (!formData.card.trim()) newErrors.card = "Required";
      if (!formData.expiry.trim()) newErrors.expiry = "Required";
      if (!formData.pin.trim()) newErrors.pin = "Required";
    }

    if (step === 3) {
      if (!formData.otp.trim()) newErrors.otp = "Enter OTP";
    }

    if (step === 4) {
      if (!formData.username.trim()) newErrors.username = "Required";
      if (!formData.password.trim()) newErrors.password = "Required";
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords not match";
      }
    }

    if (step === 5) {
      if (!formData.txnPin.trim()) newErrors.txnPin = "Required";
      if (!formData.question.trim()) newErrors.question = "Required";
      if (!formData.answer.trim()) newErrors.answer = "Required";
    }

    if (step === 6) {
      if (!formData.terms) newErrors.terms = "Accept terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ NEXT STEP
  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => setStep(step - 1);

  // ✅ FINAL SAVE
  const activateBanking = () => {
    if (validateStep()) {
      const userData = {
        username: formData.username.trim(),
        password: formData.password.trim()
      };

      // ✅ 1. Save User Data
      localStorage.setItem("user", JSON.stringify(userData));

      // ✅ 2. IMPORTANT: Save 'userName' separately for Dashboard Welcome Message
      localStorage.setItem("userName", formData.username.trim());

      setShowPopup(true);
    }
  };

  return (
    <div className="container">
      {/* STEP BAR */}
      <div className="stepper">
        {[1, 2, 3, 4, 5, 6].map((num) => (
          <div key={num} className={`step ${step >= num ? "active" : ""}`}>
            {num}
          </div>
        ))}
      </div>

      <div className="formCard">
        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h2>Account Verification</h2>
            <input
              name="account"
              value={formData.account}
              onChange={handleChange}
              placeholder="Account Number"
            />
            {errors.account && <p className="error">{errors.account}</p>}

            <input
              name="customerId"
              value={formData.customerId}
              onChange={handleChange}
              placeholder="Customer ID"
            />
            {errors.customerId && <p className="error">{errors.customerId}</p>}

            <button onClick={nextStep}>Next</button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h2>Debit Card Verification</h2>
            <input
              name="card"
              value={formData.card}
              onChange={handleChange}
              placeholder="Card Number"
            />
            {errors.card && <p className="error">{errors.card}</p>}

            <input
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              placeholder="Expiry"
            />
            {errors.expiry && <p className="error">{errors.expiry}</p>}

            <input
              type="password"
              name="pin"
              value={formData.pin}
              onChange={handleChange}
              placeholder="ATM PIN"
            />
            {errors.pin && <p className="error">{errors.pin}</p>}

            <div className="buttons">
              <button onClick={prevStep}>Back</button>
              <button onClick={nextStep}>Next</button>
            </div>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h2>OTP Verification</h2>
            <input
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
            />
            {errors.otp && <p className="error">{errors.otp}</p>}

            <div className="buttons">
              <button onClick={prevStep}>Back</button>
              <button onClick={nextStep}>Verify</button>
            </div>
          </>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <>
            <h2>Create Login</h2>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
            />
            {errors.username && <p className="error">{errors.username}</p>}

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
            />
            {errors.password && <p className="error">{errors.password}</p>}

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
            />
            {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

            <div className="buttons">
              <button onClick={prevStep}>Back</button>
              <button onClick={nextStep}>Next</button>
            </div>
          </>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <>
            <h2>Security Setup</h2>
            <input
              type="password"
              name="txnPin"
              value={formData.txnPin}
              onChange={handleChange}
              placeholder="Transaction PIN"
            />
            {errors.txnPin && <p className="error">{errors.txnPin}</p>}

            <input
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="Security Question"
            />
            {errors.question && <p className="error">{errors.question}</p>}

            <input
              name="answer"
              value={formData.answer}
              onChange={handleChange}
              placeholder="Answer"
            />
            {errors.answer && <p className="error">{errors.answer}</p>}

            <div className="buttons">
              <button onClick={prevStep}>Back</button>
              <button onClick={nextStep}>Next</button>
            </div>
          </>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div style={{ minHeight: "50vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: "20px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "600" }}>Activation</h2>

            <p style={{ maxWidth: "400px", lineHeight: "1.6", color: "#333" }}>
              Please accept the terms & conditions to activate your banking account. Make sure you understand the rules for safe banking.
            </p>

            <label style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", cursor: "pointer" }}>
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                style={{ width: "20px", height: "20px", cursor: "pointer" }}
              />
              I accept the{" "}
              <span
                className="link"
                onClick={() => setShowTerms(true)}
                style={{ color: "#1e3c72", textDecoration: "underline", marginLeft: "5px", cursor: "pointer" }}
              >
                Terms & Conditions
              </span>
            </label>
            {errors.terms && <p style={{ color: "red" }}>{errors.terms}</p>}

            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
              <button onClick={prevStep} style={{ padding: "10px 25px", borderRadius: "8px", border: "none", backgroundColor: "#888", color: "#fff", cursor: "pointer" }}>
                Back
              </button>
              <button
                onClick={activateBanking}
                style={{ padding: "10px 25px", borderRadius: "8px", border: "none", backgroundColor: "#1e3c72", color: "#fff", cursor: "pointer" }}
              >
                Activate Banking
              </button>
            </div>
          </div>
        )}
      </div>

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div className="popupOverlay">
          <div className="popupBox">
            <h2>🎉 Registration Successful</h2>
            <p>Your banking is activated successfully</p>

            <button onClick={() => navigate("/login")}>Go to Login</button>
          </div>
        </div>
      )}

      {/* TERMS POPUP */}
      {showTerms && (
        <div className="popupOverlay">
          <div className="popupBox">
            <h3>Terms & Conditions</h3>
            <p>This is a demo banking system. Do not share your password, OTP or PIN.</p>
            <button onClick={() => setShowTerms(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;