import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function VehicleLoan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vehicleType: "",
    vehicleBrand: "",
    vehicleModel: "",
    vehiclePrice: "",
    downPayment: "",
    loanAmount: "",
    tenure: "",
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
    aadhaarFile: null,     // required
    panFile: null,         // required
    incomeProof: null,     // optional
    bankStatement: null    // optional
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

  // Validation function
  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.fullName) { tempErrors.fullName = "Full Name is required"; isValid = false; }
    if (!formData.phone) { tempErrors.phone = "Phone Number is required"; isValid = false; }
    if (!formData.email) { tempErrors.email = "Email is required"; isValid = false; }
    if (!formData.vehicleType) { tempErrors.vehicleType = "Vehicle Type is required"; isValid = false; }
    if (!formData.vehicleBrand) { tempErrors.vehicleBrand = "Vehicle Brand is required"; isValid = false; }
    if (!formData.vehicleModel) { tempErrors.vehicleModel = "Vehicle Model is required"; isValid = false; }
    if (!formData.vehiclePrice) { tempErrors.vehiclePrice = "Vehicle Price is required"; isValid = false; }
    if (!formData.loanAmount) { tempErrors.loanAmount = "Loan Amount is required"; isValid = false; }
    if (!formData.tenure) { tempErrors.tenure = "Loan Tenure is required"; isValid = false; }
    if (!formData.aadhaarFile) { tempErrors.aadhaarFile = "Aadhaar File is required"; isValid = false; }
    if (!formData.panFile) { tempErrors.panFile = "PAN File is required"; isValid = false; }

    setErrors(tempErrors);
    return isValid;
  };

  // Demo submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Vehicle Loan Form Submitted (Demo):", formData);

    setTimeout(() => {
      alert("Vehicle Loan Application Submitted Successfully (Demo)");

      // Reset form
      setFormData({
        vehicleType: "",
        vehicleBrand: "",
        vehicleModel: "",
        vehiclePrice: "",
        downPayment: "",
        loanAmount: "",
        tenure: "",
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

      navigate("/loan-success"); // Optional: redirect to success page
    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Vehicle Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>
        {/* Vehicle Details */}
        <h3>Vehicle Details</h3>
        <select name="vehicleType" onChange={handleChange}>
          <option value="">Select Vehicle Type</option>
          <option>Car</option>
          <option>Bike</option>
          <option>Scooter</option>
          <option>Commercial Vehicle</option>
        </select>
        {errors.vehicleType && <span className="error">{errors.vehicleType}</span>}

        <div className="form-row">
          <input name="vehicleBrand" placeholder="Vehicle Brand" onChange={handleChange} />
          {errors.vehicleBrand && <span className="error">{errors.vehicleBrand}</span>}
          <input name="vehicleModel" placeholder="Vehicle Model" onChange={handleChange} />
          {errors.vehicleModel && <span className="error">{errors.vehicleModel}</span>}
        </div>

        <div className="form-row">
          <input name="vehiclePrice" placeholder="Vehicle Price" onChange={handleChange} />
          {errors.vehiclePrice && <span className="error">{errors.vehiclePrice}</span>}
          <input name="downPayment" placeholder="Down Payment" onChange={handleChange} />
        </div>

        <div className="form-row">
          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange} />
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
          <input name="tenure" placeholder="Loan Tenure (Years)" onChange={handleChange} />
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        {/* Applicant Details */}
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

        {/* Employment Details */}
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

        {/* Bank Details */}
        <h3>Bank Account Details</h3>
        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
          <input name="accountNumber" placeholder="Account Number" onChange={handleChange} />
        </div>

        <input name="ifsc" placeholder="IFSC Code" onChange={handleChange} />

        {/* Upload Documents */}
        <h3>Upload Documents</h3>
        <label>Aadhaar Card</label>
        <input type="file" name="aadhaarFile" onChange={handleChange} />
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card</label>
        <input type="file" name="panFile" onChange={handleChange} />
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Income Proof (Optional)</label>
        <input type="file" name="incomeProof" onChange={handleChange} />

        <label>Bank Statement (Last 6 Months) (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange} />

        <button className="apply-btn">Submit Vehicle Loan Application</button>
      </form>
    </div>
  );
}

export default VehicleLoan;