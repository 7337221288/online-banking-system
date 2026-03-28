import React, { useEffect, useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(data);

    // mark read
    const updated = data.map((n) => ({ ...n, read: true }));
    localStorage.setItem("notifications", JSON.stringify(updated));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>🔔 Notifications</h2>

      {notifications.length === 0 ? (
        <p>No Notifications</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} style={{ marginBottom: "10px" }}>
            <p>{n.message}</p>
            <small>{n.time}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;