import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function ConstructionLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    aadhaar: "",
    pan: "",
    plotLocation: "",
    plotSize: "",
    constructionType: "",
    estimatedCost: "",
    loanAmount: "",
    tenure: "",
    contractorName: "",
    contractorPhone: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,
    panFile: null,
    plotDocument: null,
    planApproval: null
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

    if (!formData.fullName) newErrors.fullName = "Enter full name";
    if (!formData.phone) newErrors.phone = "Enter phone number";
    if (!formData.email) newErrors.email = "Enter email";
    if (!formData.aadhaar) newErrors.aadhaar = "Enter Aadhaar";
    if (!formData.pan) newErrors.pan = "Enter PAN";

    if (!formData.plotLocation) newErrors.plotLocation = "Enter plot location";
    if (!formData.plotSize) newErrors.plotSize = "Enter plot size";
    if (!formData.constructionType) newErrors.constructionType = "Select construction type";

    if (!formData.estimatedCost) newErrors.estimatedCost = "Enter estimated cost";
    if (!formData.loanAmount) newErrors.loanAmount = "Enter loan amount";
    if (!formData.tenure) newErrors.tenure = "Enter tenure";

    if (!formData.contractorName) newErrors.contractorName = "Enter contractor name";
    if (!formData.contractorPhone) newErrors.contractorPhone = "Enter contractor phone";

    if (!formData.bankName) newErrors.bankName = "Enter bank name";
    if (!formData.accountNumber) newErrors.accountNumber = "Enter account number";
    if (!formData.ifsc) newErrors.ifsc = "Enter IFSC";

    // 🔴 Required Files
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
      return; // ❌ stop submit
    }

    setErrors({});

    // ✅ Navigate success page
    navigate("/loan-success");

    // 🔄 Reset form
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      aadhaar: "",
      pan: "",
      plotLocation: "",
      plotSize: "",
      constructionType: "",
      estimatedCost: "",
      loanAmount: "",
      tenure: "",
      contractorName: "",
      contractorPhone: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      aadhaarFile: null,
      panFile: null,
      plotDocument: null,
      planApproval: null
    });
  };

  return (
    <div className="loan-form-page">

      <h2>Construction Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Applicant */}
        <h3>Applicant Information</h3>

        <div className="form-row">
          <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange}/>
          <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange}/>
        </div>
        {errors.fullName && <span className="error">{errors.fullName}</span>}
        {errors.phone && <span className="error">{errors.phone}</span>}

        <div className="form-row">
          <input name="email" placeholder="Email" value={formData.email} onChange={handleChange}/>
          <input name="aadhaar" placeholder="Aadhaar" value={formData.aadhaar} onChange={handleChange}/>
        </div>
        {errors.email && <span className="error">{errors.email}</span>}
        {errors.aadhaar && <span className="error">{errors.aadhaar}</span>}

        <input name="pan" placeholder="PAN" value={formData.pan} onChange={handleChange}/>
        {errors.pan && <span className="error">{errors.pan}</span>}

        {/* Plot */}
        <h3>Plot Details</h3>

        <div className="form-row">
          <input name="plotLocation" placeholder="Plot Location" value={formData.plotLocation} onChange={handleChange}/>
          <input name="plotSize" placeholder="Plot Size" value={formData.plotSize} onChange={handleChange}/>
        </div>
        {errors.plotLocation && <span className="error">{errors.plotLocation}</span>}
        {errors.plotSize && <span className="error">{errors.plotSize}</span>}

        <select name="constructionType" value={formData.constructionType} onChange={handleChange}>
          <option value="">Select Construction Type</option>
          <option>Individual House</option>
          <option>Apartment</option>
          <option>Commercial Building</option>
        </select>
        {errors.constructionType && <span className="error">{errors.constructionType}</span>}

        {/* Construction */}
        <h3>Construction Details</h3>

        <div className="form-row">
          <input name="estimatedCost" placeholder="Estimated Cost" value={formData.estimatedCost} onChange={handleChange}/>
          <input name="loanAmount" placeholder="Loan Amount" value={formData.loanAmount} onChange={handleChange}/>
        </div>
        {errors.estimatedCost && <span className="error">{errors.estimatedCost}</span>}
        {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}

        <input name="tenure" placeholder="Tenure (Years)" value={formData.tenure} onChange={handleChange}/>
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        {/* Contractor */}
        <h3>Contractor Details</h3>

        <div className="form-row">
          <input name="contractorName" placeholder="Contractor Name" value={formData.contractorName} onChange={handleChange}/>
          <input name="contractorPhone" placeholder="Contractor Phone" value={formData.contractorPhone} onChange={handleChange}/>
        </div>
        {errors.contractorName && <span className="error">{errors.contractorName}</span>}
        {errors.contractorPhone && <span className="error">{errors.contractorPhone}</span>}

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

        <label>Plot Document (Optional)</label>
        <input type="file" name="plotDocument" onChange={handleChange}/>

        <label>Plan Approval (Optional)</label>
        <input type="file" name="planApproval" onChange={handleChange}/>

        <button type="submit" className="apply-btn">
          Submit Construction Loan Application
        </button>

      </form>
    </div>
  );
}

export default ConstructionLoan;