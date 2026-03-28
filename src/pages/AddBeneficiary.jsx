import React, { useState, useEffect } from "react";
import "./AddBeneficiary.css";

function AddBeneficiary() {
  const [activeTab, setActiveTab] = useState("canara");

  const [formData, setFormData] = useState({
    accountNumber: "",
    reAccountNumber: "",
    bankName: "",
    ifsc: "",
    beneficiaryName: "",
    nickname: "",
    upiId: "",
    upiNumber: ""
  });

  const [errors, setErrors] = useState({});
  const [verified, setVerified] = useState(false);
  
  // ✅ New State for Saved List
  const [savedBeneficiaries, setSavedBeneficiaries] = useState([]);

  // ✅ Load Beneficiaries from LocalStorage on Page Load
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("beneficiaries")) || [];
    setSavedBeneficiaries(stored);
  }, []);

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Only numbers for account fields
    if (name === "accountNumber" || name === "reAccountNumber") {
      if (!/^[0-9]*$/.test(value)) {
        return;
      }
    }

    // IFSC uppercase
    if (name === "ifsc") {
      value = value.toUpperCase();
    }

    setFormData({
      ...formData,
      [name]: value
    });

    if (name === "beneficiaryName") {
      setVerified(false);
    }
  };

  const handleVerify = () => {
    let newErrors = {};

    if (!formData.beneficiaryName) {
      newErrors.beneficiaryName = "Enter Beneficiary Name";
    } else if (!/^[A-Za-z. ]+$/.test(formData.beneficiaryName)) {
      newErrors.beneficiaryName = "Only letters and dot allowed";
    } else {
      setVerified(true);
      alert("Verified Successfully");
    }

    setErrors(newErrors);
  };

  // ✅ Remove Beneficiary
  const handleRemove = (id) => {
    const updatedList = savedBeneficiaries.filter((b) => b.id !== id);
    setSavedBeneficiaries(updatedList);
    localStorage.setItem("beneficiaries", JSON.stringify(updatedList));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Validation Logic (Same as before)
    if (activeTab === "canara" || activeTab === "other") {
      if (!formData.accountNumber) newErrors.accountNumber = "Fill this field";
      if (!formData.reAccountNumber) newErrors.reAccountNumber = "Fill this field";
      if (formData.accountNumber !== formData.reAccountNumber) {
        newErrors.reAccountNumber = "Account numbers do not match";
      }
      if (activeTab === "other" && !formData.bankName) newErrors.bankName = "Select Bank";
      if (activeTab === "other" && !formData.ifsc) newErrors.ifsc = "Fill this field";
      if (!verified) newErrors.beneficiaryName = "Please verify beneficiary name";
      if (!formData.nickname) newErrors.nickname = "Fill this field";
    }

    if (activeTab === "upiId") {
      if (!formData.upiId) newErrors.upiId = "Enter UPI ID";
    }

    if (activeTab === "upiNumber") {
      if (!/^[0-9]{10}$/.test(formData.upiNumber)) {
        newErrors.upiNumber = "Enter valid mobile number";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      
      // ✅ Create New Beneficiary Object
      const newBeneficiary = {
        id: Date.now(),
        type: activeTab,
        name: formData.beneficiaryName || formData.nickname || "UPI User",
        accountNumber: formData.accountNumber || formData.upiNumber || formData.upiId,
        bankName: activeTab === "canara" ? "Canara Bank" : formData.bankName,
        ifsc: formData.ifsc,
        upiId: formData.upiId
      };

      // ✅ Update State & LocalStorage
      const updatedList = [...savedBeneficiaries, newBeneficiary];
      setSavedBeneficiaries(updatedList);
      localStorage.setItem("beneficiaries", JSON.stringify(updatedList));

      alert("Beneficiary Added Successfully");

      // ✅ Reset Form
      setFormData({
        accountNumber: "",
        reAccountNumber: "",
        bankName: "",
        ifsc: "",
        beneficiaryName: "",
        nickname: "",
        upiId: "",
        upiNumber: ""
      });
      setVerified(false);
    }
  };

  return (
    <div className="beneficiary-page">
      <div className="beneficiary-card">
        <h2>Add Beneficiary</h2>

        {/* ✅ SAVED BENEFICIARIES SECTION (TOP) */}
        <div className="saved-beneficiaries-section">
          <h3>Saved Beneficiaries</h3>
          {savedBeneficiaries.length === 0 ? (
            <p className="no-data">No beneficiaries added yet.</p>
          ) : (
            <div className="beneficiaries-list">
              {savedBeneficiaries.map((b) => (
                <div key={b.id} className="beneficiary-item">
                  <div className="details">
                    <strong>{b.name}</strong>
                    <span>{b.bankName || b.type}</span>
                    <span className="acc-num">
                      {b.accountNumber ? `****${b.accountNumber.slice(-4)}` : b.upiId}
                    </span>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemove(b.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ✅ TABS & FORM (BOTTOM) */}
        <div className="tabs">
          <button
            type="button"
            className={activeTab === "canara" ? "active" : ""}
            onClick={() => setActiveTab("canara")}
          >
            Within Canara
          </button>
          <button
            type="button"
            className={activeTab === "other" ? "active" : ""}
            onClick={() => setActiveTab("other")}
          >
            Other Bank
          </button>
          <button
            type="button"
            className={activeTab === "upiId" ? "active" : ""}
            onClick={() => setActiveTab("upiId")}
          >
            UPI ID
          </button>
          <button
            type="button"
            className={activeTab === "upiNumber" ? "active" : ""}
            onClick={() => setActiveTab("upiNumber")}
          >
            UPI Number
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Form Fields (Same as before) */}
          {(activeTab === "canara" || activeTab === "other") && (
            <>
              <label>Account Number</label>
              <input
                type="text"
                name="accountNumber"
                maxLength="16"
                value={formData.accountNumber}
                onChange={handleChange}
              />
              {errors.accountNumber && <p className="error">{errors.accountNumber}</p>}

              <label>Re-enter Account Number</label>
              <input
                type="text"
                name="reAccountNumber"
                maxLength="16"
                value={formData.reAccountNumber}
                onChange={handleChange}
              />
              {errors.reAccountNumber && <p className="error">{errors.reAccountNumber}</p>}

              {activeTab === "other" && (
                <>
                  <label>Select Bank</label>
                  <select
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                  >
                    <option value="">Select Bank</option>
                    <option value="SBI">State Bank of India</option>
                    <option value="HDFC">HDFC Bank</option>
                    <option value="ICICI">ICICI Bank</option>
                    <option value="Axis">Axis Bank</option>
                    <option value="PNB">Punjab National Bank</option>
                  </select>
                  {errors.bankName && <p className="error">{errors.bankName}</p>}

                  <label>IFSC Code</label>
                  <input
                    type="text"
                    name="ifsc"
                    value={formData.ifsc}
                    onChange={handleChange}
                  />
                  {errors.ifsc && <p className="error">{errors.ifsc}</p>}
                </>
              )}

              <label>Beneficiary Name</label>
              <div className="verify-box">
                <input
                  type="text"
                  name="beneficiaryName"
                  value={formData.beneficiaryName}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="verify-btn"
                  onClick={handleVerify}
                >
                  Verify
                </button>
              </div>
              {errors.beneficiaryName && <p className="error">{errors.beneficiaryName}</p>}

              <label>Nickname</label>
              <input
                type="text"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
              />
              {errors.nickname && <p className="error">{errors.nickname}</p>}
            </>
          )}

          {activeTab === "upiId" && (
            <>
              <label>UPI ID</label>
              <input
                type="text"
                name="upiId"
                placeholder="example@upi"
                value={formData.upiId}
                onChange={handleChange}
              />
              {errors.upiId && <p className="error">{errors.upiId}</p>}
            </>
          )}

          {activeTab === "upiNumber" && (
            <>
              <label>UPI Mobile Number</label>
              <input
                type="text"
                name="upiNumber"
                maxLength="10"
                value={formData.upiNumber}
                onChange={handleChange}
              />
              {errors.upiNumber && <p className="error">{errors.upiNumber}</p>}
            </>
          )}

          <button className="confirm-btn">Confirm</button>
        </form>
      </div>
    </div>
  );
}

export default AddBeneficiary;