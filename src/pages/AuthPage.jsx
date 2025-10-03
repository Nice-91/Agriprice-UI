import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const API_URL = "https://agriprice-backend.onrender.com/api";

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        // ---- LOGIN ----
        const res = await fetch(`${API_URL}/login/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.detail || "Login failed. Please check your credentials.");
        }

        // save token & role
        localStorage.setItem("token", data.access);
        localStorage.setItem("role", data.role);

        // redirect role-based
        if (data.role === "farmer") {
          navigate("/dashboard/farmer");
        } else if (data.role === "buyer") {
          navigate("/dashboard/buyer");
        } else {
          navigate("/dashboard");
        }
      } else {
        // ---- REGISTER ----
        const res = await fetch(`${API_URL}/register/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
            role: role,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          // Handle backend validation errors
          if (data.email) throw new Error(data.email[0]);
          if (data.username) throw new Error(data.username[0]);
          if (data.password) throw new Error(data.password[0]);
          throw new Error(data.detail || "Signup failed");
        }

        alert("Account created! Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        {/* LEFT SIDE INFO */}
        <div className="auth-left">
          <h1>{isLogin ? "Welcome Back" : "Let's Get Started"}</h1>
          <p className="small-text">
            Get informed about the current crop prices at different markets
            across Rwanda. This platform allows you to track daily crop prices
            in your market.
          </p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="auth-right">
          {isLogin ? (
            // ---- LOGIN FORM ----
            <form onSubmit={handleSubmit}>
              <h2>Login</h2>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </button>
              {error && <p className="error">{error}</p>}
              <p>
                Not a Member?{" "}
                <span onClick={() => setIsLogin(false)}>Sign up here</span>
              </p>
            </form>
          ) : (
            // ---- REGISTER FORM ----
            <form onSubmit={handleSubmit}>
              <h2>Sign up</h2>
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Create Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              {/* Role selection */}
              <div class="role-selection">
                <label >
                  <input
                    type="radio"
                    name="role"
                    value="buyer"
                    checked={role === "buyer"}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  Buyer
                </label>
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="farmer"
                    checked={role === "farmer"}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  Farmer
                </label>
              </div>

              <button type="submit" disabled={!role || loading}>
                {loading ? "Signing up..." : "Sign up"}
              </button>
              {error && <p className="error">{error}</p>}
              <p>
                Already a Member?{" "}
                <span onClick={() => setIsLogin(true)}>Sign in here</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
