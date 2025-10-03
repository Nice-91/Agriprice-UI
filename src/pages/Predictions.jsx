import { useEffect, useState } from "react";
import { api } from "../api"; // your axios instance
import { Link, useLocation } from "react-router-dom"; // ✅ important for navbar

export default function Predictions() {
  const location = useLocation(); // ✅ needed for active nav link

  const [products, setProducts] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [form, setForm] = useState({
    product: "",
    predicted_price: "",
    season: "all",
    reason: "",
  });

  // Fetch products and predictions from backend
  useEffect(() => {
    api.get("/products/").then((res) => setProducts(res.data));
    api.get("/price-predictions/").then((res) => setPredictions(res.data));
  }, []);

  // Handle form changes
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post("/price-predictions/", form);
      setPredictions([res.data, ...predictions]);
      setForm({ product: "", predicted_price: "", season: "all", reason: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to submit prediction");
    }
  }

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className="navbar">
        <div className="nav-left">
            <img src="/images/logo.jpeg" alt="" />
          <span className="brand">AgriPrice</span>
        </div>
        <ul className="nav-right">
          <li className={location.pathname === "/products" ? "active" : ""}>
            <Link to="/products">
              <i className="fa-solid fa-seedling"></i> Products
            </Link>
          </li>
          <li className={location.pathname === "/predictions" ? "active" : ""}>
            <Link to="/predictions">
              <i className="fa-solid fa-chart-line"></i> Price Predictions
            </Link>
          </li>
          <li className={location.pathname === "/notifications" ? "active" : ""}>
            <Link to="/notifications">
              <i className="fa-solid fa-bell"></i> Notifications
            </Link>
          </li>
        </ul>
      </nav>

      <div className="wrapper">
        {/* ---------- LEFT PANEL ---------- */}
        <aside className="info-panel">
          <div className="market-section">
            <h3>
              <i className="fa-solid fa-chart-line"></i> Market Insights
            </h3>
            <div style={{ position: "relative", width: "100%" }}>
              <img
                src="/images/Countryside woman checking her phone _ Premium Photo.jpeg"
                alt="Market Insights"
              />
              <h2>
                <p>Stay informed by checking</p>
                <p>market trends or adding</p>
                <p>your own price predictions.</p>
              </h2>
            </div>
          </div>

          <div className="crops">
            <div className="crop-card">
              <i className="fa-solid fa-seedling"></i>
              <span>Maize</span>
            </div>
            <div className="crop-card">
              <i className="fa-solid fa-apple-whole"></i>
              <span>Beans</span>
            </div>
            <div className="crop-card">
              <i className="fa-solid fa-leaf"></i>
              <span>Coffee</span>
            </div>
          </div>
        </aside>

        {/* ---------- RIGHT FORM PANEL ---------- */}
        <main className="form-area">
          <div className="form-card">
            <h2 className="form-title">
              <i className="fa-solid fa-pen"></i> Add Price Prediction
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>
                  <i className="fa-solid fa-seedling"></i> Product
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <i className="fa-solid fa-money-bill-wave"></i> Predicted Price
                </label>
                <input
                  name="predicted_price"
                  type="number"
                  placeholder="Enter price in RWF"
                  value={form.predicted_price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fa-solid fa-sun"></i> Season
                </label>
                <select
                  name="season"
                  value={form.season}
                  onChange={handleChange}
                >
                  <option value="all">All</option>
                  <option value="rainy">Rainy</option>
                  <option value="dry">Dry</option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  <i className="fa-solid fa-lightbulb"></i> Reason
                </label>
                <textarea
                  rows="3"
                  placeholder="Brief reason for this prediction"
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-submit">
                <i className="fa-solid fa-paper-plane"></i> Submit
              </button>
            </form>

            {/* ---------- PREDICTION LIST ---------- */}
            <ul className="prediction-list" style={{ marginTop: "1.5rem" }}>
              {predictions.map((p) => (
                <li key={p.id}>
                  <strong>{p.product_name}</strong> – {p.predicted_price} (
                  {p.season})
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </>
  );
}
