import React, { useEffect, useState } from "react";
import "./Header.css";

function DashboardHeader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notifications")) || [];
    const unread = data.filter((n) => !n.read).length;
    setCount(unread);
  }, []);

  return (
    <div className="header">
      <h2>Bank App</h2>

      <div className="icons">
        <div className="notification">
          🔔
          {count > 0 && <span className="badge">{count}</span>}
        </div>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="profile-img"
        />
      </div>
    </div>
  );
}

export default DashboardHeader;