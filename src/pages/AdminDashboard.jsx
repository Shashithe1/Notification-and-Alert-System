import React, { useState } from "react";
import AlertForm from "../components/AlertForm";

export default function AdminDashboard() {
  const [alerts, setAlerts] = useState([]);

  const handleCreate = (newAlert) => {
    setAlerts([...alerts, newAlert]);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <AlertForm onCreate={handleCreate} />
      <h3 className="text-lg mt-6">Created Alerts</h3>
      {alerts.length === 0 ? (
        <p>No alerts yet.</p>
      ) : (
        <ul>
          {alerts.map((a, i) => (
            <li key={i}>{a.title} - {a.severity}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
