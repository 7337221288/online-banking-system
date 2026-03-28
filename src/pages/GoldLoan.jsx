import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function GoldLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    goldType: "",
    goldWeight: "",
    goldPurity: "",
    goldValue: "",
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
    goldBill: null
  });

  const [errors, setErrors] = useState({});

  // ✅ Handle Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ Validation
  const validate = () => {
    let newErrors = {};

    if (!formData.goldType) newErrors.goldType = "Select gold type";
    if (!formData.goldWeight) newErrors.goldWeight = "Enter gold weight";
    if (!formData.goldPurity) newErrors.goldPurity = "Enter purity";
    if (!formData.goldValue) newErrors.goldValue = "Enter gold value";
    if (!formData.loanAmount) newErrors.loanAmount = "Enter loan amount";
    if (!formData.tenure) newErrors.tenure = "Enter tenure";

    if (!formData.fullName) newErrors.fullName = "Enter full name";
    if (!formData.phone) newErrors.phone = "Enter phone number";
    if (!formData.email) newErrors.email = "Enter email";

    if (!formData.pan) newErrors.pan = "Enter PAN";
    if (!formData.aadhaar) newErrors.aadhaar = "Enter Aadhaar";

    if (!formData.bankName) newErrors.bankName = "Enter bank name";
    if (!formData.accountNumber) newErrors.accountNumber = "Enter account number";
    if (!formData.ifsc) newErrors.ifsc = "Enter IFSC";

    if (!formData.aadhaarFile) newErrors.aadhaarFile = "Aadhaar file required";
    if (!formData.panFile) newErrors.panFile = "PAN file required";

    return newErrors;
  };

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    // ✅ Navigate to Success Page
    navigate("/loan-success");

    // 🔄 Reset Form
    setFormData({
      goldType: "",
      goldWeight: "",
      goldPurity: "",
      goldValue: "",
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
      goldBill: null
    });
  };

  return (
    <div className="loan-form-page">

      <h2>Gold Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Gold Details */}
        <h3>Gold Details</h3>

        <select name="goldType" value={formData.goldType} onChange={handleChange}>
          <option value="">Select Gold Type</option>
          <option>Gold Jewellery</option>
          <option>Gold Coins</option>
          <option>Gold Bars</option>
        </select>
        {errors.goldType && <span className="error">{errors.goldType}</span>}

        <div className="form-row">
          <input name="goldWeight" placeholder="Gold Weight (grams)" value={formData.goldWeight} onChange={handleChange}/>
          <input name="goldPurity" placeholder="Gold Purity (22K / 24K)" value={formData.goldPurity} onChange={handleChange}/>
        </div>
        {errors.goldWeight && <span className="error">{errors.goldWeight}</span>}
        {errors.goldPurity && <span className="error">{errors.goldPurity}</span>}

        <div className="form-row">
          <input name="goldValue" placeholder="Estimated Gold Value" value={formData.goldValue} onChange={handleChange}/>
          <input name="loanAmount" placeholder="Loan Amount Required" value={formData.loanAmount} onChange={handleChange}/>
        </div>
        {errors.goldValue && <span className="error">{errors.goldValue}</span>}
        {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}

        <input name="tenure" placeholder="Loan Tenure (Months)" value={formData.tenure} onChange={handleChange}/>
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        {/* Applicant */}
        <h3>Applicant Information</h3>

        <div className="form-row">
          <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange}/>
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange}/>
        </div>
        {errors.fullName && <span className="error">{errors.fullName}</span>}
        {errors.phone && <span className="error">{errors.phone}</span>}

        <div className="form-row">
          <input name="email" placeholder="Email Address" value={formData.email} onChange={handleChange}/>
          <input name="pan" placeholder="PAN Number" value={formData.pan} onChange={handleChange}/>
        </div>
        {errors.email && <span className="error">{errors.email}</span>}
        {errors.pan && <span className="error">{errors.pan}</span>}

        <input name="aadhaar" placeholder="Aadhaar Number" value={formData.aadhaar} onChange={handleChange}/>
        {errors.aadhaar && <span className="error">{errors.aadhaar}</span>}

        {/* Bank */}
        <h3>Bank Account Details</h3>

        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" value={formData.bankName} onChange={handleChange}/>
          <input name="accountNumber" placeholder="Account Number" value={formData.accountNumber} onChange={handleChange}/>
        </div>
        {errors.bankName && <span className="error">{errors.bankName}</span>}
        {errors.accountNumber && <span className="error">{errors.accountNumber}</span>}

        <input name="ifsc" placeholder="IFSC Code" value={formData.ifsc} onChange={handleChange}/>
        {errors.ifsc && <span className="error">{errors.ifsc}</span>}

        {/* Files */}
        <h3>Upload Documents</h3>

        <label>Aadhaar Card *</label>
        <input type="file" name="aadhaarFile" onChange={handleChange}/>
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card *</label>
        <input type="file" name="panFile" onChange={handleChange}/>
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Gold Purchase Bill (Optional)</label>
        <input type="file" name="goldBill" onChange={handleChange}/>

        <button type="submit" className="apply-btn">
          Submit Gold Loan Application
        </button>

      </form>
    </div>
  );
}

export default GoldLoan;