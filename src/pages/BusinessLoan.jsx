import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function BusinessLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    registrationNumber: "",
    businessAddress: "",
    yearsInBusiness: "",
    annualTurnover: "",
    loanAmount: "",
    loanPurpose: "",
    tenure: "",
    ownerName: "",
    phone: "",
    email: "",
    pan: "",
    aadhaar: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,   // required
    panFile: null,       // required
    registrationFile: null,
    bankStatement: null,
    gstFile: null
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

    if (!formData.businessName) {
      tempErrors.businessName = "Business Name is required";
      isValid = false;
    }

    if (!formData.businessType) {
      tempErrors.businessType = "Business Type is required";
      isValid = false;
    }

    if (!formData.loanAmount) {
      tempErrors.loanAmount = "Loan Amount is required";
      isValid = false;
    }

    if (!formData.tenure) {
      tempErrors.tenure = "Loan Tenure is required";
      isValid = false;
    }

    if (!formData.ownerName) {
      tempErrors.ownerName = "Owner Name is required";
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

    console.log("Business Loan Submitted:", formData);

    setTimeout(() => {
      alert("Business Loan Application Submitted Successfully");

      // reset form
      setFormData({
        businessName: "",
        businessType: "",
        registrationNumber: "",
        businessAddress: "",
        yearsInBusiness: "",
        annualTurnover: "",
        loanAmount: "",
        loanPurpose: "",
        tenure: "",
        ownerName: "",
        phone: "",
        email: "",
        pan: "",
        aadhaar: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        aadhaarFile: null,
        panFile: null,
        registrationFile: null,
        bankStatement: null,
        gstFile: null
      });

      // 👉 success page
      navigate("/loan-success");
    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Business Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Business Details */}
        <h3>Business Details</h3>

        <div className="form-row">
          <input name="businessName" placeholder="Business Name" onChange={handleChange} />
          {errors.businessName && <span className="error">{errors.businessName}</span>}

          <input name="businessType" placeholder="Business Type" onChange={handleChange} />
          {errors.businessType && <span className="error">{errors.businessType}</span>}
        </div>

        <div className="form-row">
          <input name="registrationNumber" placeholder="Registration Number" onChange={handleChange} />
          <input name="yearsInBusiness" placeholder="Years in Business" onChange={handleChange} />
        </div>

        <input name="businessAddress" placeholder="Business Address" onChange={handleChange} />

        <div className="form-row">
          <input name="annualTurnover" placeholder="Annual Turnover" onChange={handleChange} />
          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        </div>

        <div className="form-row">
          <input name="loanPurpose" placeholder="Loan Purpose" onChange={handleChange} />
          <input name="tenure" placeholder="Loan Tenure (Years)" onChange={handleChange} />
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        {/* Owner Details */}
        <h3>Owner Information</h3>

        <div className="form-row">
          <input name="ownerName" placeholder="Owner Name" onChange={handleChange} />
          {errors.ownerName && <span className="error">{errors.ownerName}</span>}

          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        <div className="form-row">
          <input name="email" placeholder="Email Address" onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}

          <input name="pan" placeholder="PAN Number" onChange={handleChange} />
        </div>

        <input name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange} />

        {/* Bank Details */}
        <h3>Bank Details</h3>

        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
          <input name="accountNumber" placeholder="Account Number" onChange={handleChange} />
        </div>

        <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} />

        {/* Upload Documents */}
        <h3>Upload Documents</h3>

        <label>Aadhaar Card *</label>
        <input type="file" name="aadhaarFile" onChange={handleChange} />
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card *</label>
        <input type="file" name="panFile" onChange={handleChange} />
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Registration Certificate (Optional)</label>
        <input type="file" name="registrationFile" onChange={handleChange} />

        <label>Bank Statement (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange} />

        <label>GST Certificate (Optional)</label>
        <input type="file" name="gstFile" onChange={handleChange} />

        <button className="apply-btn">
          Submit Business Loan Application
        </button>

      </form>
    </div>
  );
}

export default BusinessLoan;