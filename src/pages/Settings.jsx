import React, { useState, useEffect } from "react";
import "./Settings.css";

function SettingsWithSecurity() {
  const [tab, setTab] = useState("settings");

  // ✅ PREFERENCES
  const [prefs, setPrefs] = useState({
    darkMode: false,
    notifications: true,
    language: "English",
    currency: "INR",
    autoLogout: 5,
    theme: "blue",
  });

  // ✅ EXTRA FEATURES
  const [extra, setExtra] = useState({
    remember: true,
    biometric: false,
    sound: true,
    hideBalance: false,
  });

  // ✅ ALERTS
  const [alerts, setAlerts] = useState({
    email: true,
    sms: false,
  });

  // ✅ BALANCE CONTROL
  const [showBalance, setShowBalance] = useState(true);

  // 🆕 REAL ACCOUNT BALANCE (Account Summary nundi)
  const [accountBalance] = useState(75000);

  // 🆕 CARD FEATURES
  const [cardLimit, setCardLimit] = useState("");
  const [limitError, setLimitError] = useState("");
  const [cardBlocked, setCardBlocked] = useState(false);

  // ✅ LOGIN HISTORY
  const [loginHistory] = useState([
    { device: "Chrome - Windows", time: "Today 10:30 AM", location: "India" },
    { device: "Android App", time: "Yesterday 8:15 PM", location: "Hyderabad" },
  ]);

  // ✅ DEVICES
  const [devices, setDevices] = useState([
    { id: 1, name: "Chrome - Windows", location: "India" },
    { id: 2, name: "Mobile App - Android", location: "Hyderabad" },
  ]);

  const [twoFA, setTwoFA] = useState(false);

  // 🌙 DARK MODE
  useEffect(() => {
    document.body.className = prefs.darkMode ? "dark" : "";
  }, [prefs.darkMode]);

  // 🎨 THEME
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--main-color",
      prefs.theme === "green" ? "green" : "#004080"
    );
  }, [prefs.theme]);

  // ⏳ AUTO LOGOUT
  useEffect(() => {
    const timer = setTimeout(() => {
      alert("Session Expired ⏳");
    }, prefs.autoLogout * 60000);
    return () => clearTimeout(timer);
  }, [prefs.autoLogout]);

  // 🔄 HANDLERS
  const toggle = (key) => setPrefs({ ...prefs, [key]: !prefs[key] });
  const toggleExtra = (key) => setExtra({ ...extra, [key]: !extra[key] });

  const handleChange = (e) =>
    setPrefs({ ...prefs, [e.target.name]: e.target.value });

  const save = () => {
    localStorage.setItem(
      "bankSettings",
      JSON.stringify({ prefs, extra, alerts })
    );
    alert("Saved Successfully ✅");
  };

  const reset = () => window.location.reload();

  const removeDevice = (id) =>
    setDevices(devices.filter((d) => d.id !== id));

  // 🆕 LIMIT LOGIC
  const handleLimitSave = () => {
    if (cardLimit > accountBalance) {
      setLimitError("❌ Limit exceeds Account Balance");
    } else {
      setLimitError("");
      alert("Limit Set Successfully ✅");
    }
  };

  return (
    <div className="settings-container">
      <h2>Settings</h2>

      {/* TABS */}
      <div className="tabs">
        <button
          className={tab === "settings" ? "active" : ""}
          onClick={() => setTab("settings")}
        >
          Settings
        </button>
        <button
          className={tab === "security" ? "active" : ""}
          onClick={() => setTab("security")}
        >
          Security
        </button>
      </div>

      {/* SETTINGS */}
      {tab === "settings" && (
        <div className="card">
          <h3>Preferences</h3>

          <div className="toggle-row">
            <span>Dark Mode</span>
            <div
              className={`switch ${prefs.darkMode ? "on" : ""}`}
              onClick={() => toggle("darkMode")}
            />
          </div>

          <div className="toggle-row">
            <span>Notifications</span>
            <div
              className={`switch ${prefs.notifications ? "on" : ""}`}
              onClick={() => toggle("notifications")}
            />
          </div>

          <div className="form-group">
            <label>Language</label>
            <select name="language" onChange={handleChange}>
              <option>English</option>
              <option>Telugu</option>
              <option>Hindi</option>
            </select>
          </div>

          <div className="form-group">
            <label>Currency</label>
            <select name="currency" onChange={handleChange}>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>

          <div className="form-group">
            <label>Auto Logout</label>
            <select name="autoLogout" onChange={handleChange}>
              <option value="5">5 min</option>
              <option value="10">10 min</option>
              <option value="15">15 min</option>
            </select>
          </div>

          <div className="form-group">
            <label>Theme</label>
            <select name="theme" onChange={handleChange}>
              <option value="blue">Blue</option>
              <option value="green">Green</option>
            </select>
          </div>

          <h4>Advanced</h4>

          <div className="toggle-row">
            <span>Remember Me</span>
            <div
              className={`switch ${extra.remember ? "on" : ""}`}
              onClick={() => toggleExtra("remember")}
            />
          </div>

          <div className="toggle-row">
            <span>Biometric</span>
            <div
              className={`switch ${extra.biometric ? "on" : ""}`}
              onClick={() => toggleExtra("biometric")}
            />
          </div>

          <div className="toggle-row">
            <span>Sound</span>
            <div
              className={`switch ${extra.sound ? "on" : ""}`}
              onClick={() => toggleExtra("sound")}
            />
          </div>

          {/* ✅ SHOW BALANCE */}
          <div className="toggle-row">
            <span>Show Balance</span>
            <div
              className={`switch ${showBalance ? "on" : ""}`}
              onClick={() => setShowBalance(!showBalance)}
            />
          </div>

          {/* 🆕 REAL BALANCE */}
          <h4>
            Account Balance: {showBalance ? `₹${accountBalance}` : "****"}
          </h4>

          {/* 🆕 CARD LIMIT */}
          <div className="form-group">
            <label>Set Card Limit (₹)</label>
            <input
              type="number"
              value={cardLimit}
              onChange={(e) => setCardLimit(e.target.value)}
            />
          </div>

          <button className="primary-btn" onClick={handleLimitSave}>
            Set Limit
          </button>

          {limitError && <p style={{ color: "red" }}>{limitError}</p>}

          {/* ALERTS */}
          <h4>Alerts</h4>

          <div className="toggle-row">
            <span>Email Alerts</span>
            <div
              className={`switch ${alerts.email ? "on" : ""}`}
              onClick={() => setAlerts({ ...alerts, email: !alerts.email })}
            />
          </div>

          <div className="toggle-row">
            <span>SMS Alerts</span>
            <div
              className={`switch ${alerts.sms ? "on" : ""}`}
              onClick={() => setAlerts({ ...alerts, sms: !alerts.sms })}
            />
          </div>

          <div className="btn-group">
            <button className="save-btn" onClick={save}>
              Save
            </button>
            <button className="reset-btn" onClick={reset}>
              Reset
            </button>
          </div>
        </div>
      )}

      {/* SECURITY */}
      {tab === "security" && (
        <>
          <div className="card">
            <h3>Two-Factor Authentication</h3>
            <button
              className="primary-btn"
              onClick={() => setTwoFA(!twoFA)}
            >
              {twoFA ? "Disable 2FA" : "Enable 2FA"}
            </button>
          </div>

          {/* 🆕 CARD BLOCK */}
          <div className="card">
            <h3>Card Control</h3>

            <button
              className={cardBlocked ? "primary-btn" : "danger-btn"}
              onClick={() => setCardBlocked(!cardBlocked)}
            >
              {cardBlocked ? "Unblock Card" : "Block Card"}
            </button>

            <p>
              Status:
              <span style={{ color: cardBlocked ? "red" : "green" }}>
                {cardBlocked ? " Blocked 🚫" : " Active ✅"}
              </span>
            </p>
          </div>

          <div className="card">
            <h3>Active Devices</h3>

            {devices.map((d) => (
              <div key={d.id} className="device">
                <div>
                  <strong>{d.name}</strong>
                  <p>{d.location}</p>
                </div>
                <button onClick={() => removeDevice(d.id)}>Remove</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default SettingsWithSecurity;