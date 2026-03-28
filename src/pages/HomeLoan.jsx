import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function HomeLoan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    propertyValue: "",
    downPayment: "",
    loanAmount: "",
    tenure: "",
    propertyType: "",
    propertyAddress: "",
    fullName: "",
    dob: "",
    phone: "",
    email: "",
    pan: "",
    aadhaar: "",
    occupation: "",
    company: "",
    experience: "",
    monthlyIncome: "",
    existingEmi: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,
    panFile: null,
    incomeProof: null,
    bankStatement: null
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

  // Validation
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.fullName) { tempErrors.fullName = "Full Name is required"; isValid = false; }
    if (!formData.phone) { tempErrors.phone = "Phone Number is required"; isValid = false; }
    if (!formData.email) { tempErrors.email = "Email is required"; isValid = false; }
    if (!formData.propertyValue) { tempErrors.propertyValue = "Property Value is required"; isValid = false; }
    if (!formData.loanAmount) { tempErrors.loanAmount = "Loan Amount is required"; isValid = false; }
    if (!formData.tenure) { tempErrors.tenure = "Loan Tenure is required"; isValid = false; }
    if (!formData.propertyType) { tempErrors.propertyType = "Property Type is required"; isValid = false; }
    if (!formData.aadhaarFile) { tempErrors.aadhaarFile = "Aadhaar File is required"; isValid = false; }
    if (!formData.panFile) { tempErrors.panFile = "PAN File is required"; isValid = false; }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Form Data Submitted (Demo):", formData);

    setTimeout(() => {
      alert("Home Loan Application Submitted Successfully (Demo)");

      setFormData({
        propertyValue: "",
        downPayment: "",
        loanAmount: "",
        tenure: "",
        propertyType: "",
        propertyAddress: "",
        fullName: "",
        dob: "",
        phone: "",
        email: "",
        pan: "",
        aadhaar: "",
        occupation: "",
        company: "",
        experience: "",
        monthlyIncome: "",
        existingEmi: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        aadhaarFile: null,
        panFile: null,
        incomeProof: null,
        bankStatement: null
      });

      // ✅ IMPORTANT CHANGE HERE
      navigate("/loan-success", { state: { loanType: "Home Loan" } });

    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Home Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>
        
        <h3>Property Details</h3>
        <div className="form-row">
          <input name="propertyValue" placeholder="Property Value" onChange={handleChange} />
          {errors.propertyValue && <span className="error">{errors.propertyValue}</span>}
          <input name="downPayment" placeholder="Down Payment" onChange={handleChange} />
        </div>

        <div className="form-row">
          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
          <input name="tenure" placeholder="Loan Tenure (Years)" onChange={handleChange} />
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        <select name="propertyType" onChange={handleChange}>
          <option value="">Property Type</option>
          <option>Apartment</option>
          <option>Independent House</option>
          <option>Villa</option>
          <option>Plot</option>
        </select>
        {errors.propertyType && <span className="error">{errors.propertyType}</span>}

        <input name="propertyAddress" placeholder="Property Address" onChange={handleChange} />

        <h3>Applicant Information</h3>
        <div className="form-row">
          <input name="fullName" placeholder="Full Name" onChange={handleChange} />
          {errors.fullName && <span className="error">{errors.fullName}</span>}
          <input type="date" name="dob" onChange={handleChange} />
        </div>

        <div className="form-row">
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
          <input name="email" placeholder="Email Address" onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <input name="pan" placeholder="PAN Number" onChange={handleChange} />
          <input name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange} />
        </div>

        <h3>Employment Details</h3>
        <div className="form-row">
          <input name="occupation" placeholder="Occupation" onChange={handleChange} />
          <input name="company" placeholder="Company Name" onChange={handleChange} />
        </div>

        <div className="form-row">
          <input name="experience" placeholder="Years of Experience" onChange={handleChange} />
          <input name="monthlyIncome" placeholder="Monthly Income" onChange={handleChange} />
        </div>

        <input name="existingEmi" placeholder="Existing EMI" onChange={handleChange} />

        <h3>Bank Account Details</h3>
        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
          <input name="accountNumber" placeholder="Account Number" onChange={handleChange} />
        </div>

        <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} />

        <h3>Upload Documents</h3>
        <label>Aadhaar Card</label>
        <input type="file" name="aadhaarFile" onChange={handleChange} />
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card</label>
        <input type="file" name="panFile" onChange={handleChange} />
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Income Proof (Optional)</label>
        <input type="file" name="incomeProof" onChange={handleChange} />

        <label>Bank Statement (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange} />

        <button className="apply-btn">Submit Home Loan Application</button>
      </form>
    </div>
  );
}

export default HomeLoan;