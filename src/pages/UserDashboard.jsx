import React, { useState } from "react";
import AlertCard from "../components/AlertCard";

export default function UserDashboard() {
  const [alerts, setAlerts] = useState([
    { id: 1, title: "System Update", message: "Planned downtime at 9 PM", severity: "Info", read: false }
  ]);

  const toggleRead = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: !a.read } : a));
  };

  const snoozeAlert = (id) => {
    alert(`Alert ${id} snoozed for today!`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">User Dashboard</h2>
      {alerts.map(alert => (
        <AlertCard
          key={alert.id}
          alert={alert}
          onSnooze={snoozeAlert}
          onToggleRead={toggleRead}
        />
      ))}
    </div>
  );
}


