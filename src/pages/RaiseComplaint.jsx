import React, { useState, useEffect } from "react";

function RaiseComplaint() {
  const [formData, setFormData] = useState({
    category: "",
    subject: "",
    description: ""
  });
  const [errors, setErrors] = useState({});

  const [successMsg, setSuccessMsg] = useState("");

  // ✅ load from localStorage (initial)
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem("complaints");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ whenever complaints change → save
  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  const validate = () => {
    const newErrors = {};
    if (!formData.category) newErrors.category = "Select a category";
    if (!formData.subject) newErrors.subject = "Enter subject";
    if (!formData.description) newErrors.description = "Enter description";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const complaintId = "CMP" + Math.floor(100000 + Math.random() * 900000);

    const newComplaint = {
      id: complaintId,
      category: formData.category,
      subject: formData.subject,
      date: new Date().toLocaleString()
    };

    // ✅ update state (auto saved via useEffect)
    setComplaints([newComplaint, ...complaints]);

    setSuccessMsg(`✅ Complaint Submitted! ID: ${complaintId}`);

    setFormData({ category: "", subject: "", description: "" });
    setErrors({});
  };

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      
      <h1 style={{ color: "#004080", marginBottom: "20px" }}>Raise Complaint</h1>

      {successMsg && (
        <div style={{
          backgroundColor: "#d4edda",
          color: "#155724",
          padding: "12px",
          borderRadius: "6px",
          marginBottom: "15px",
          border: "1px solid #c3e6cb"
        }}>
          {successMsg}
        </div>
      )}

      <div style={{ backgroundColor: "#f8f8f8", padding: "20px", borderRadius: "10px" }}>
        
        <label>
          Category
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            style={{ padding: "10px", borderRadius: "5px", width: "100%", marginBottom: "10px", border: errors.category ? "1px solid red" : "1px solid #ccc" }}
          >
            <option value="">-- Select --</option>
            <option value="Cards">Cards</option>
            <option value="Loans">Loans</option>
            <option value="Payments">Payments</option>
            <option value="Investments">Investments</option>
            <option value="Others">Others</option>
          </select>
          {errors.category && <span style={{ color: "red", fontSize: "12px" }}>{errors.category}</span>}
        </label>

        <label>
          Subject
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            style={{ padding: "10px", borderRadius: "5px", width: "100%", marginBottom: "10px", border: errors.subject ? "1px solid red" : "1px solid #ccc" }}
          />
          {errors.subject && <span style={{ color: "red", fontSize: "12px" }}>{errors.subject}</span>}
        </label>

        <label>
          Description
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            style={{ padding: "10px", borderRadius: "5px", width: "100%", height: "120px", border: errors.description ? "1px solid red" : "1px solid #ccc" }}
          />
          {errors.description && <span style={{ color: "red", fontSize: "12px" }}>{errors.description}</span>}
        </label>

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "10px",
            padding: "12px",
            backgroundColor: "#004080",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit Complaint
        </button>
      </div>

      {/* ✅ RECENT COMPLAINTS */}
      {complaints.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3 style={{ color: "#004080" }}>Recent Complaints</h3>

          {complaints.map((c) => (
            <div key={c.id} style={{
              background: "#fff",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}>
              <p><b>ID:</b> {c.id}</p>
              <p><b>Category:</b> {c.category}</p>
              <p><b>Subject:</b> {c.subject}</p>
              <p><b>Date:</b> {c.date}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default RaiseComplaint;