import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function AgricultureLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    farmerName: "",
    fatherName: "",
    phone: "",
    aadhaar: "",
    pan: "",
    landArea: "",
    landLocation: "",
    cropType: "",
    irrigationType: "",
    loanAmount: "",
    tenure: "",
    annualIncome: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,
    landDocument: null,
    bankPassbook: null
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

    if (!formData.farmerName) newErrors.farmerName = "Enter farmer name";
    if (!formData.fatherName) newErrors.fatherName = "Enter father name";
    if (!formData.phone) newErrors.phone = "Enter phone number";
    if (!formData.aadhaar) newErrors.aadhaar = "Enter Aadhaar number";

    if (!formData.landArea) newErrors.landArea = "Enter land area";
    if (!formData.landLocation) newErrors.landLocation = "Enter land location";
    if (!formData.cropType) newErrors.cropType = "Enter crop type";
    if (!formData.irrigationType) newErrors.irrigationType = "Enter irrigation type";

    if (!formData.loanAmount) newErrors.loanAmount = "Enter loan amount";
    if (!formData.tenure) newErrors.tenure = "Enter tenure";
    if (!formData.annualIncome) newErrors.annualIncome = "Enter income";

    if (!formData.bankName) newErrors.bankName = "Enter bank name";
    if (!formData.accountNumber) newErrors.accountNumber = "Enter account number";
    if (!formData.ifsc) newErrors.ifsc = "Enter IFSC code";

    // 🔴 Required file
    if (!formData.aadhaarFile) newErrors.aadhaarFile = "Aadhaar file required";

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

    // ✅ Navigate to success page
    navigate("/loan-success");

    // 🔄 Reset
    setFormData({
      farmerName: "",
      fatherName: "",
      phone: "",
      aadhaar: "",
      pan: "",
      landArea: "",
      landLocation: "",
      cropType: "",
      irrigationType: "",
      loanAmount: "",
      tenure: "",
      annualIncome: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      aadhaarFile: null,
      landDocument: null,
      bankPassbook: null
    });
  };

  return (
    <div className="loan-form-page">

      <h2>Agriculture Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Farmer */}
        <h3>Farmer Information</h3>

        <div className="form-row">
          <input name="farmerName" placeholder="Farmer Name" value={formData.farmerName} onChange={handleChange}/>
          <input name="fatherName" placeholder="Father Name" value={formData.fatherName} onChange={handleChange}/>
        </div>
        {errors.farmerName && <span className="error">{errors.farmerName}</span>}
        {errors.fatherName && <span className="error">{errors.fatherName}</span>}

        <div className="form-row">
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange}/>
          <input name="aadhaar" placeholder="Aadhaar Number" value={formData.aadhaar} onChange={handleChange}/>
        </div>
        {errors.phone && <span className="error">{errors.phone}</span>}
        {errors.aadhaar && <span className="error">{errors.aadhaar}</span>}

        <input name="pan" placeholder="PAN Number" value={formData.pan} onChange={handleChange}/>

        {/* Land */}
        <h3>Land Details</h3>

        <div className="form-row">
          <input name="landArea" placeholder="Land Area (Acres)" value={formData.landArea} onChange={handleChange}/>
          <input name="landLocation" placeholder="Land Location" value={formData.landLocation} onChange={handleChange}/>
        </div>
        {errors.landArea && <span className="error">{errors.landArea}</span>}
        {errors.landLocation && <span className="error">{errors.landLocation}</span>}

        <div className="form-row">
          <input name="cropType" placeholder="Crop Type" value={formData.cropType} onChange={handleChange}/>
          <input name="irrigationType" placeholder="Irrigation Type" value={formData.irrigationType} onChange={handleChange}/>
        </div>
        {errors.cropType && <span className="error">{errors.cropType}</span>}
        {errors.irrigationType && <span className="error">{errors.irrigationType}</span>}

        {/* Loan */}
        <h3>Loan Details</h3>

        <div className="form-row">
          <input name="loanAmount" placeholder="Loan Amount" value={formData.loanAmount} onChange={handleChange}/>
          <input name="tenure" placeholder="Loan Tenure (Years)" value={formData.tenure} onChange={handleChange}/>
        </div>
        {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        <input name="annualIncome" placeholder="Annual Income" value={formData.annualIncome} onChange={handleChange}/>
        {errors.annualIncome && <span className="error">{errors.annualIncome}</span>}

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

        <label>Land Document (Optional)</label>
        <input type="file" name="landDocument" onChange={handleChange}/>

        <label>Bank Passbook (Optional)</label>
        <input type="file" name="bankPassbook" onChange={handleChange}/>

        <button type="submit" className="apply-btn">
          Submit Agriculture Loan Application
        </button>

      </form>
    </div>
  );
}

export default AgricultureLoan;