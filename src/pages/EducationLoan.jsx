import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoanForm.css";

function EducationLoan() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    courseName: "",
    collegeName: "",
    country: "",
    courseDuration: "",
    courseFees: "",
    loanAmount: "",
    tenure: "",
    studentName: "",
    dob: "",
    phone: "",
    email: "",
    aadhaar: "",
    pan: "",
    parentName: "",
    occupation: "",
    monthlyIncome: "",
    existingEmi: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    aadhaarFile: null,       // required
    panFile: null,           // required
    admissionLetter: null,   // required
    feeStructure: null,      // optional
    bankStatement: null      // optional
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

    if (!formData.studentName) {
      tempErrors.studentName = "Student Name is required";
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

    if (!formData.courseName) {
      tempErrors.courseName = "Course Name is required";
      isValid = false;
    }

    if (!formData.collegeName) {
      tempErrors.collegeName = "College Name is required";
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

    // ✅ Required files
    if (!formData.aadhaarFile) {
      tempErrors.aadhaarFile = "Aadhaar File is required";
      isValid = false;
    }

    if (!formData.panFile) {
      tempErrors.panFile = "PAN File is required";
      isValid = false;
    }

    if (!formData.admissionLetter) {
      tempErrors.admissionLetter = "Admission Letter is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  // ✅ Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Education Loan Submitted:", formData);

    setTimeout(() => {
      alert("Education Loan Application Submitted Successfully!");

      // Reset form
      setFormData({
        courseName: "",
        collegeName: "",
        country: "",
        courseDuration: "",
        courseFees: "",
        loanAmount: "",
        tenure: "",
        studentName: "",
        dob: "",
        phone: "",
        email: "",
        aadhaar: "",
        pan: "",
        parentName: "",
        occupation: "",
        monthlyIncome: "",
        existingEmi: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        aadhaarFile: null,
        panFile: null,
        admissionLetter: null,
        feeStructure: null,
        bankStatement: null
      });

      // ✅ Success page
      navigate("/loan-success", {
        state: { loanType: "Education Loan" }
      });

    }, 1000);
  };

  return (
    <div className="loan-form-page">
      <h2>Education Loan Application</h2>

      <form className="loan-form" onSubmit={handleSubmit}>

        {/* Course Details */}
        <h3>Course Details</h3>

        <div className="form-row">
          <input name="courseName" placeholder="Course Name" onChange={handleChange}/>
          {errors.courseName && <span className="error">{errors.courseName}</span>}

          <input name="collegeName" placeholder="College Name" onChange={handleChange}/>
          {errors.collegeName && <span className="error">{errors.collegeName}</span>}
        </div>

        <div className="form-row">
          <input name="country" placeholder="Country" onChange={handleChange}/>
          <input name="courseDuration" placeholder="Duration (Years)" onChange={handleChange}/>
        </div>

        <div className="form-row">
          <input name="courseFees" placeholder="Course Fees" onChange={handleChange}/>
          <input name="loanAmount" placeholder="Loan Amount" onChange={handleChange}/>
          {errors.loanAmount && <span className="error">{errors.loanAmount}</span>}
        </div>

        <input name="tenure" placeholder="Loan Tenure" onChange={handleChange}/>
        {errors.tenure && <span className="error">{errors.tenure}</span>}

        {/* Student */}
        <h3>Student Information</h3>

        <div className="form-row">
          <input name="studentName" placeholder="Student Name" onChange={handleChange}/>
          {errors.studentName && <span className="error">{errors.studentName}</span>}

          <input type="date" name="dob" onChange={handleChange}/>
        </div>

        <div className="form-row">
          <input name="phone" placeholder="Phone" onChange={handleChange}/>
          {errors.phone && <span className="error">{errors.phone}</span>}

          <input name="email" placeholder="Email" onChange={handleChange}/>
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <input name="aadhaar" placeholder="Aadhaar Number" onChange={handleChange}/>
          <input name="pan" placeholder="PAN Number" onChange={handleChange}/>
        </div>

        {/* Parent */}
        <h3>Parent Details</h3>

        <div className="form-row">
          <input name="parentName" placeholder="Parent Name" onChange={handleChange}/>
          <input name="occupation" placeholder="Occupation" onChange={handleChange}/>
        </div>

        <div className="form-row">
          <input name="monthlyIncome" placeholder="Monthly Income" onChange={handleChange}/>
          <input name="existingEmi" placeholder="Existing EMI" onChange={handleChange}/>
        </div>

        {/* Bank */}
        <h3>Bank Details</h3>

        <div className="form-row">
          <input name="bankName" placeholder="Bank Name" onChange={handleChange}/>
          <input name="accountNumber" placeholder="Account Number" onChange={handleChange}/>
        </div>

        <input name="ifsc" placeholder="IFSC Code" onChange={handleChange}/>

        {/* Documents */}
        <h3>Upload Documents</h3>

        <label>Aadhaar Card</label>
        <input type="file" name="aadhaarFile" onChange={handleChange}/>
        {errors.aadhaarFile && <span className="error">{errors.aadhaarFile}</span>}

        <label>PAN Card</label>
        <input type="file" name="panFile" onChange={handleChange}/>
        {errors.panFile && <span className="error">{errors.panFile}</span>}

        <label>Admission Letter</label>
        <input type="file" name="admissionLetter" onChange={handleChange}/>
        {errors.admissionLetter && <span className="error">{errors.admissionLetter}</span>}

        <label>Fee Structure (Optional)</label>
        <input type="file" name="feeStructure" onChange={handleChange}/>

        <label>Bank Statement (Optional)</label>
        <input type="file" name="bankStatement" onChange={handleChange}/>

        <button className="apply-btn">
          Submit Education Loan Application
        </button>

      </form>
    </div>
  );
}

export default EducationLoan;