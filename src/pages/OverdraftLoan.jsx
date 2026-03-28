import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function OverdraftLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    businessAddress: "",
    yearsInBusiness: "",
    annualTurnover: "",
    overdraftLimit: "",
    purpose: "",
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
    businessDoc: null,
    bankStatement: null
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

    // Business
    if (!formData.businessName) newErrors.businessName = "Enter business name";
    if (!formData.businessType) newErrors.businessType = "Enter business type";
    if (!formData.businessAddress) newErrors.businessAddress = "Enter address";
    if (!formData.yearsInBusiness) newErrors.yearsInBusiness = "Enter years";
    if (!formData.annualTurnover) newErrors.annualTurnover = "Enter turnover";

    // Loan
    if (!formData.overdraftLimit) newErrors.overdraftLimit = "Enter limit";
    if (!formData.purpose) newErrors.purpose = "Enter purpose";

    // Applicant
    if (!formData.fullName) newErrors.fullName = "Enter name";
    if (!formData.phone) newErrors.phone = "Enter phone";
    if (!formData.email) newErrors.email = "Enter email";
    if (!formData.pan) newErrors.pan = "Enter PAN";
    if (!formData.aadhaar) newErrors.aadhaar = "Enter Aadhaar";

    // Bank
    if (!formData.bankName) newErrors.bankName = "Enter bank";
    if (!formData.accountNumber) newErrors.accountNumber = "Enter account number";
    if (!formData.ifsc) newErrors.ifsc = "Enter IFSC";

    // Files (Required)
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
      return; // ❌ stop
    }

    setErrors({});

    // ✅ Navigate success page
    navigate("/loan-success");

    // 🔄 Reset form
    setFormData({
      businessName: "",
      businessType: "",
      businessAddress: "",
      yearsInBusiness: "",
      annualTurnover: "",
      overdraftLimit: "",
      purpose: "",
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
      businessDoc: null,
      bankStatement: null
    });
  };

  return (
    <div className="loan-form-page">

      <h2>Overdraft / Cash Credit Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Business */}
        <h3>Business Details</h3>

        <div className="form-row">
          <input name="businessName" placeholder="Business Name" value={formData.businessName} onChange={handleChange}/>
          <input name="businessType" placeholder="Business Type" value={formData.businessType} onChange={handleChange}/>
        </div>
        {errors.businessName && <span className="error">{errors.businessName}</span>}
        {errors.businessType && <span className="error">{errors.businessType}</span>}

        <input name="businessAddress" placeholder="Business Address" value={formData.businessAddress} onChange={handleChange}/>
        {errors.businessAddress && <span className="error">{errors.businessAddress}</span>}

        <div className="form-row">
          <input name="yearsInBusiness" placeholder="Years in Business" value={formData.yearsInBusiness} onChange={handleChange}/>
          <input name="annualTurnover" placeholder="Annual Turnover" value={formData.annualTurnover} onChange={handleChange}/>
        </div>
        {errors.yearsInBusiness && <span className="error">{errors.yearsInBusiness}</span>}
        {errors.annualTurnover && <span className="error">{errors.annualTurnover}</span>}

        {/* Loan */}
        <h3>Loan Details</h3>

        <div className="form-row">
          <input name="overdraftLimit" placeholder="Overdraft Limit" value={formData.overdraftLimit} onChange={handleChange}/>
          <input name="purpose" placeholder="Purpose" value={formData.purpose} onChange={handleChange}/>
        </div>
        {errors.overdraftLimit && <span className="error">{errors.overdraftLimit}</span>}
        {errors.purpose && <span className="error">{errors.purpose}</span>}

        {/* Applicant */}
        <h3>Applicant Information</h3>

        <div className="form-row">
          <input name="fullName" placeholder="Name" value={formData.fullName} onChange={handleChange}/>
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange}/>
        </div>
        {errors.fullName && <span className="error">{errors.fullName}</span>}
        {errors.phone && <span className="error">{errors.phone}</span>}

        <div className="form-row">
          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange}/>
          <input name="pan" placeholder="PAN" value={formData.pan} onChange={handleChange}/>
        </div>
        {errors.email && <span className="error">{errors.email}</span>}
        {errors.pan && <span className="error">{errors.pan}</span>}

        <input name="aadhaar" placeholder="Aadhaar" value={formData.aadhaar} onChange={handleChange}/>
        {errors.aadhaar && <span className="error">{errors.aadhaar}</span>}

        {/* Bank */}
        <h3>Bank Details</h3>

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

        <label>Business Document (Optional)</label>
        <input type="file" name="businessDoc" onChange={handleChange}/>

        <label>Bank Statement (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange}/>

        <button type="submit" className="apply-btn">
          Submit Overdraft Application
        </button>

      </form>
    </div>
  );
}

export default OverdraftLoan;