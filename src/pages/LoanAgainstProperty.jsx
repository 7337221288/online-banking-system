import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function LoanAgainstProperty() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    propertyType: "",
    propertyValue: "",
    loanAmount: "",
    tenure: "",
    propertyAddress: "",
    ownerName: "",
    phone: "",
    email: "",
    pan: "",
    aadhaar: "",
    occupation: "",
    company: "",
    monthlyIncome: "",
    existingEmi: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,   // required
    panFile: null,       // required
    propertyDocs: null,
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

  // ✅ Validation
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.propertyType) {
      tempErrors.propertyType = "Property Type is required";
      isValid = false;
    }

    if (!formData.propertyValue) {
      tempErrors.propertyValue = "Property Value is required";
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

    console.log("Loan Against Property Submitted:", formData);

    setTimeout(() => {
      alert("Loan Against Property Submitted Successfully");

      // reset form
      setFormData({
        propertyType: "",
        propertyValue: "",
        loanAmount: "",
        tenure: "",
        propertyAddress: "",
        ownerName: "",
        phone: "",
        email: "",
        pan: "",
        aadhaar: "",
        occupation: "",
        company: "",
        monthlyIncome: "",
        existingEmi: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        aadhaarFile: null,
        panFile: null,
        propertyDocs: null,
        bankStatement: null
      });

      navigate("/loan-success");
    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Loan Against Property Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Property Details */}
        <h3>Property Details</h3>

        <select name="propertyType" onChange={handleChange}>
          <option value="">Select Property Type</option>
          <option>Residential House</option>
          <option>Apartment</option>
          <option>Commercial Property</option>
          <option>Land / Plot</option>
        </select>
        {errors.propertyType && <span className="error">{errors.propertyType}</span>}

        <div className="form-row">
          <input name="propertyValue" placeholder="Property Value" onChange={handleChange} />
          {errors.propertyValue && <span className="error">{errors.propertyValue}</span>}

          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        </div>

        <input name="tenure" placeholder="Loan Tenure (Years)" onChange={handleChange} />
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        <input name="propertyAddress" placeholder="Property Address" onChange={handleChange} />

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

        {/* Employment */}
        <h3>Employment Details</h3>

        <div className="form-row">
          <input name="occupation" placeholder="Occupation" onChange={handleChange} />
          <input name="company" placeholder="Company Name" onChange={handleChange} />
        </div>

        <div className="form-row">
          <input name="monthlyIncome" placeholder="Monthly Income" onChange={handleChange} />
          <input name="existingEmi" placeholder="Existing EMI" onChange={handleChange} />
        </div>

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

        <label>Property Documents (Optional)</label>
        <input type="file" name="propertyDocs" onChange={handleChange} />

        <label>Bank Statement (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange} />

        <button className="apply-btn">
          Submit Loan Application
        </button>

      </form>
    </div>
  );
}

export default LoanAgainstProperty;