import { useEffect, useState } from "react";
import { api } from "../api";
import "../style.css";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/notifications/")
      .then((res) => setNotifications(res.data.results || res.data))
      .catch((err) => {
        console.error("Notifications error:", err.response || err.message);
        setError("Failed to load notifications. Make sure you are logged in.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading notifications...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="notifications-container">
      <h1>Notifications</h1>
      {notifications.length === 0 ? (
        <p>No notifications yet.</p>
      ) : (
        notifications.map((note) => (
          <div key={note.id} className="notification-card">
            <h3>{note.title || "No title"}</h3>
            <p>{note.message || "No message"}</p>
            <span>{note.created_at ? new Date(note.created_at).toLocaleString() : "Unknown time"}</span>
          </div>
        ))
      )}
    </div>
  );
}
