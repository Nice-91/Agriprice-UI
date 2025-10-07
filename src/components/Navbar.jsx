import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
// import "../index.css";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/src/assets/logo.PNG" alt="logo" />
        <p className="logo-heading">AgriPrice</p>
      </div>

      <div className="hamburger" onClick={() => setMenuOpen((prev) => !prev)}>
        &#9776;
      </div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link
          className={location.pathname === "/products" ? "active" : ""}
          to="/products"
        >
          Products
        </Link>
        <Link
          className={location.pathname === "/predictions" ? "active" : ""}
          to="/predictions"
        >
          Price Predictions
        </Link>
        <Link
          className={location.pathname === "/notifications" ? "active" : ""}
          to="/notifications"
        >
          Notifications
        </Link>
        <Link
          className={location.pathname === "/profile" ? "active" : ""}
          to="/profile"
        >
          Profile
        </Link>
      </div>
    </nav>
  );
}
