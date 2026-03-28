import React, { useState, useEffect, useRef } from "react";
import "./Profile.css";

function Profile() {
  const fileInputRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    account: "",
    address: "",
    profilePic: ""
  });

  const [formData, setFormData] = useState(user);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    const registeredName = localStorage.getItem("userName") || "User";

    const initialData = {
      name: storedUser.name || registeredName,
      email: storedUser.email || "",
      phone: storedUser.phone || "",
      account: storedUser.account || "1234 5678 9012",
      address: storedUser.address || "",
      profilePic: storedUser.profilePic || ""
    };

    setUser(initialData);
    setFormData(initialData);
  }, []);

  const handleEdit = () => setIsEditing(true);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          profilePic: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (e) => {
    e.stopPropagation(); // Prevents opening file input when clicking remove
    setFormData({
      ...formData,
      profilePic: ""
    });
  };

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem("user", JSON.stringify(formData));
    setIsEditing(false);
    alert("Profile Updated Successfully ✅");
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const getInitial = () => {
    if (formData.name) {
      return formData.name.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-image">
          {/* ✅ Conditional Rendering: Photo or Initial Letter */}
          {formData.profilePic ? (
            <img src={formData.profilePic} alt="profile" />
          ) : (
            <div className="initial-avatar">
              {getInitial()}
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
          />

          {/* ✅ OVERLAY ON IMAGE (Only when Editing) */}
          {isEditing && (
            <div className="image-overlay" onClick={handleImageClick}>
              <span className="camera-icon">📷</span>
              <span className="overlay-text">Change</span>
            </div>
          )}
          
          {/* ✅ Small Remove Button on Top Right (Only if photo exists and editing) */}
          {isEditing && formData.profilePic && (
             <button className="remove-photo-btn" onClick={handleRemovePhoto}>
                ✕
             </button>
          )}
        </div>

        <div className="profile-details">
          <label>Name</label>
          <input name="name" value={formData.name || ""} disabled={!isEditing} onChange={handleChange} />

          <label>Email</label>
          <input name="email" value={formData.email || ""} disabled={!isEditing} onChange={handleChange} />

          <label>Phone</label>
          <input name="phone" value={formData.phone || ""} disabled={!isEditing} onChange={handleChange} />

          <label>Account Number</label>
          <input value={formData.account || "1234 5678 9012"} disabled />

          <label>Address</label>
          <input name="address" value={formData.address || ""} disabled={!isEditing} onChange={handleChange} />
        </div>

        <div className="profile-buttons">
          {!isEditing ? (
            <button onClick={handleEdit}>Edit Profile</button>
          ) : (
            <>
              <button className="save" onClick={handleSave}>Save</button>
              <button className="cancel" onClick={handleCancel}>Cancel</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;