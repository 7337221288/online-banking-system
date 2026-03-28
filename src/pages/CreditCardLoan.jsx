import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function CreditCardLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    cardNumber: "",
    cardType: "",
    cardLimit: "",
    loanAmount: "",
    tenure: "",
    fullName: "",
    phone: "",
    email: "",
    pan: "",
    aadhaar: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,   // required
    panFile: null,       // required
    cardStatement: null  // optional
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ Validation
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.cardNumber) {
      tempErrors.cardNumber = "Card Number is required";
      isValid = false;
    }

    if (!formData.cardType) {
      tempErrors.cardType = "Card Type is required";
      isValid = false;
    }

    if (!formData.loanAmount) {
      tempErrors.loanAmount = "Loan Amount is required";
      isValid = false;
    }

    if (!formData.tenure) {
      tempErrors.tenure = "Tenure is required";
      isValid = false;
    }

    if (!formData.fullName) {
      tempErrors.fullName = "Full Name is required";
      isValid = false;
    }

    if (!formData.phone) {
      tempErrors.phone = "Phone Number is required";
      isValid = false;
    }

    if (!formData.email) {
      tempErrors.email = "Email is required";
      isValid = false;
    }

    // ✅ Required files
    if (!formData.aadhaarFile) {
      tempErrors.aadhaarFile = "Aadhaar File is required";
      isValid = false;
    }

    if (!formData.panFile) {
      tempErrors.panFile = "PAN File is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill all required fields");
      return;
    }

    console.log("Credit Card Loan Submitted:", formData);

    setTimeout(() => {
      alert("Credit Card Loan Application Submitted Successfully");

      // reset form
      setFormData({
        cardNumber: "",
        cardType: "",
        cardLimit: "",
        loanAmount: "",
        tenure: "",
        fullName: "",
        phone: "",
        email: "",
        pan: "",
        aadhaar: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        aadhaarFile: null,
        panFile: null,
        cardStatement: null
      });

      navigate("/loan-success");
    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Credit Card Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Credit Card Details */}
        <h3>Credit Card Details</h3>

        <div className="form-row">
          <input name="cardNumber" placeholder="Card Number" onChange={handleChange} />
          {errors.cardNumber && <span className="error">{errors.cardNumber}</span>}

          <input name="cardType" placeholder="Card Type" onChange={handleChange} />
          {errors.cardType && <span className="error">{errors.cardType}</span>}
        </div>

        <div className="form-row">
          <input name="cardLimit" placeholder="Card Limit" onChange={handleChange} />
          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        </div>

        <input name="tenure" placeholder="Loan Tenure (Months)" onChange={handleChange} />
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        {/* Applicant */}
        <h3>Applicant Information</h3>

        <div className="form-row">
          <input name="fullName" placeholder="Full Name" onChange={handleChange} />
          {errors.fullName && <span className="error">{errors.fullName}</span>}

          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        <div className="form-row">
          <input name="email" placeholder="Email" onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}

          <input name="pan" placeholder="PAN Number" onChange={handleChange} />
        </div>

        <input name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange} />

        {/* Bank */}
        <h3>Bank Details</h3>

        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
          <input name="accountNumber" placeholder="Account Number" onChange={handleChange} />
        </div>

        <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} />

        {/* Upload */}
        <h3>Upload Documents</h3>

        <label>Aadhaar Card *</label>
        <input type="file" name="aadhaarFile" onChange={handleChange} />
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card *</label>
        <input type="file" name="panFile" onChange={handleChange} />
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Card Statement (Optional)</label>
        <input type="file" name="cardStatement" onChange={handleChange} />

        <button className="apply-btn">
          Submit Credit Card Loan
        </button>

      </form>
    </div>
  );
}

export default CreditCardLoan;