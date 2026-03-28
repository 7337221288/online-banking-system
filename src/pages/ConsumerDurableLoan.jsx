import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function ConsumerDurableLoan() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productName: "",
    productCategory: "",
    productPrice: "",
    downPayment: "",
    loanAmount: "",
    tenure: "",
    fullName: "",
    phone: "",
    email: "",
    aadhaar: "",
    pan: "",
    occupation: "",
    monthlyIncome: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,
    panFile: null,
    productInvoice: null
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

    // Product
    if (!formData.productName) newErrors.productName = "Enter product name";
    if (!formData.productCategory) newErrors.productCategory = "Enter category";
    if (!formData.productPrice) newErrors.productPrice = "Enter price";
    if (!formData.loanAmount) newErrors.loanAmount = "Enter loan amount";
    if (!formData.tenure) newErrors.tenure = "Enter tenure";

    // Applicant
    if (!formData.fullName) newErrors.fullName = "Enter name";
    if (!formData.phone) newErrors.phone = "Enter phone";
    if (!formData.email) newErrors.email = "Enter email";
    if (!formData.aadhaar) newErrors.aadhaar = "Enter Aadhaar";
    if (!formData.pan) newErrors.pan = "Enter PAN";

    // Employment
    if (!formData.occupation) newErrors.occupation = "Enter occupation";
    if (!formData.monthlyIncome) newErrors.monthlyIncome = "Enter income";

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
      productName: "",
      productCategory: "",
      productPrice: "",
      downPayment: "",
      loanAmount: "",
      tenure: "",
      fullName: "",
      phone: "",
      email: "",
      aadhaar: "",
      pan: "",
      occupation: "",
      monthlyIncome: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      aadhaarFile: null,
      panFile: null,
      productInvoice: null
    });
  };

  return (
    <div className="loan-form-page">

      <h2>Consumer Durable Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Product */}
        <h3>Product Details</h3>

        <div className="form-row">
          <input name="productName" placeholder="Product Name" value={formData.productName} onChange={handleChange}/>
          <input name="productCategory" placeholder="Category" value={formData.productCategory} onChange={handleChange}/>
        </div>
        {errors.productName && <span className="error">{errors.productName}</span>}
        {errors.productCategory && <span className="error">{errors.productCategory}</span>}

        <div className="form-row">
          <input name="productPrice" placeholder="Product Price" value={formData.productPrice} onChange={handleChange}/>
          <input name="downPayment" placeholder="Down Payment" value={formData.downPayment} onChange={handleChange}/>
        </div>
        {errors.productPrice && <span className="error">{errors.productPrice}</span>}

        <div className="form-row">
          <input name="loanAmount" placeholder="Loan Amount" value={formData.loanAmount} onChange={handleChange}/>
          <input name="tenure" placeholder="Tenure (Months)" value={formData.tenure} onChange={handleChange}/>
        </div>
        {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        {/* Applicant */}
        <h3>Applicant Information</h3>

        <div className="form-row">
          <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange}/>
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange}/>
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

        {/* Employment */}
        <h3>Employment Details</h3>

        <div className="form-row">
          <input name="occupation" placeholder="Occupation" value={formData.occupation} onChange={handleChange}/>
          <input name="monthlyIncome" placeholder="Monthly Income" value={formData.monthlyIncome} onChange={handleChange}/>
        </div>
        {errors.occupation && <span className="error">{errors.occupation}</span>}
        {errors.monthlyIncome && <span className="error">{errors.monthlyIncome}</span>}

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

        <label>Product Invoice (Optional)</label>
        <input type="file" name="productInvoice" onChange={handleChange}/>

        <button type="submit" className="apply-btn">
          Submit Consumer Durable Loan
        </button>

      </form>
    </div>
  );
}

export default ConsumerDurableLoan;