import { useEffect, useState } from "react";
import { api } from "../api"; 
import "../style.css";

export default function Predictions() {
  const [products, setProducts] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [form, setForm] = useState({
    product: "",
    predicted_price: "",
    season: "all",
    reason: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/products/")
      .then((res) => {
        const data = res.data.results ? res.data.results : res.data;
        setProducts(data);
      })
      .catch((err) => setError("Failed to load products."));

    api.get("/price-predictions/")
      .then((res) => {
        const data = res.data.results ? res.data.results : res.data;
        setPredictions(data);
      })
      .catch((err) => setError("Failed to load predictions."));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post("/price-predictions/", form);
      setPredictions([res.data, ...predictions]);
      setForm({ product: "", predicted_price: "", season: "all", reason: "" });
    } catch (err) {
      alert("Failed to submit prediction.");
    }
  }

  return (
    <div className="wrapper">
      {/* ---------- LEFT PANEL ---------- */}
      <aside className="info-panel">
        <div className="market-section">
          <img
            src="/images/Countryside woman checking her phone _ Premium Photo.jpeg"
            alt="Market Info"
          />
          <h2>
            Stay informed by checking<br/>
            market trends or adding your own price predictions.
          </h2>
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

      {/* ---------- RIGHT PANEL ---------- */}
      <main className="form-area">
        <div className="form-card">
          <h2 className="form-title">
            <i className="fa-solid fa-pen"></i> Add Price Prediction
          </h2>

          {error && <p className="error">{error}</p>}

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
                  <option key={p.id} value={p.id}>{p.name}</option>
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
              <select name="season" value={form.season} onChange={handleChange}>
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

          <div className="predictions-heading">Your Predictions</div>
          <ul className="prediction-list">
            {predictions.map((p) => (
              <li key={p.id}>
                <strong>{p.product_name || p.product}</strong> – {p.predicted_price} ({p.season})
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
