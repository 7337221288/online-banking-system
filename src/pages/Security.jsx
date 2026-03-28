import React, { useState } from "react";
import "./Security.css";

function Security() {

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [twoFA, setTwoFA] = useState(false);
  const [alerts, setAlerts] = useState(true);

  const [devices, setDevices] = useState([
    { id: 1, name: "Chrome - Windows", location: "India", active: true },
    { id: 2, name: "Mobile App - Android", location: "Hyderabad", active: false }
  ]);

  const [message, setMessage] = useState("");

  // Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Change Password
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    setMessage("✅ Password updated successfully");
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  // Toggle 2FA
  const handle2FA = () => {
    setTwoFA(!twoFA);
    setMessage(!twoFA ? "✅ 2FA Enabled" : "❌ 2FA Disabled");
  };

  // Remove Device
  const removeDevice = (id) => {
    setDevices(devices.filter((d) => d.id !== id));
    setMessage("⚠️ Device removed");
  };

  return (
    <div className="security-container">

      <h2>🔒 Security Settings</h2>

      {message && <p className="message">{message}</p>}

      {/* Change Password */}
      <div className="card">
        <h3>Change Password</h3>
        <form onSubmit={handlePasswordChange}>
          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={formData.currentPassword}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="submit">Update Password</button>
        </form>
      </div>

      {/* 2FA */}
      <div className="card">
        <h3>Two-Factor Authentication</h3>
        <p>Secure your account with OTP verification</p>
        <button onClick={handle2FA}>
          {twoFA ? "Disable 2FA" : "Enable 2FA"}
        </button>
      </div>

      {/* Alerts */}
      <div className="card">
        <h3>Login Alerts</h3>
        <p>Receive alerts for suspicious activity</p>
        <label className="switch">
          <input
            type="checkbox"
            checked={alerts}
            onChange={() => setAlerts(!alerts)}
          />
          <span className="slider"></span>
        </label>
      </div>

      {/* Devices */}
      <div className="card">
        <h3>Active Devices</h3>

        {devices.map((device) => (
          <div key={device.id} className="device">
            <div>
              <strong>{device.name}</strong>
              <p>{device.location}</p>
            </div>

            {!device.active && (
              <button onClick={() => removeDevice(device.id)}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Logout */}
      <div className="card danger">
        <h3>Logout from All Devices</h3>
        <button onClick={() => setMessage("⚠️ Logged out from all devices")}>
          Logout All
        </button>
      </div>

    </div>
  );
}

export default Security;