import { useEffect, useState } from "react";
import { api } from "../api"; // your axios instance with baseURL + credentials
import { Link } from "react-router-dom";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/notifications/")           // ✅ Your Django endpoint
      .then(res => setNotifications(res.data))
      .catch(() => setError("Failed to load notifications."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ✅ TOP NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <img src="/images/logo.jpeg" alt="" />
           <span className="brand">AgriPrice</span>
        </div>
        <ul className="nav-right">
          <li>
            <Link to="/products">
              <i className="fa-solid fa-seedling"></i> Products
            </Link>
          </li>
          <li>
            <Link to="/Predictions">
              <i className="fa-solid fa-chart-line"></i> Price Predictions
            </Link>
          </li>
          <li className="active">
            <Link to="/notifications">
              <i className="fa-solid fa-bell"></i> Notifications
            </Link>
          </li>
        </ul>
      </nav>

      {/* ✅ PAGE CONTENT */}
      <div className="notifications-container">
        <h1 className="notifications-title">
          <i className="fa-solid fa-bell"></i> Notifications
        </h1>
        <p className="notifications-sub">
          Stay updated with the latest price alerts and market trends
        </p>

        {loading && <p>Loading notifications...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="notifications-list">
            {notifications.length === 0 ? (
              <p style={{ textAlign: "center", color: "#777" }}>
                No notifications yet.
              </p>
            ) : (
              notifications.map(note => (
                <div key={note.id} className="notification-card">
                  <div className="icon">
                    <i className="fa-solid fa-bell"></i>
                  </div>
                  <div className="details">
                    <h3>{note.title}</h3>
                    <p>{note.message}</p>
                    <span className="time">
                      {new Date(note.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
