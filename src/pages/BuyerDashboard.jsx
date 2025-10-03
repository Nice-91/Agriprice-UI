import React, { useEffect, useState } from "react";
import "../index.css";

export default function BuyerDashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState(null); // Farmer info modal
  const [farmerLoading, setFarmerLoading] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const API_URL = "https://agriprice-backend.onrender.com/api";

  // Fetch all products
  useEffect(() => {
    if (!token || role !== "buyer") {
      window.location.href = "/";
      return;
    }

    fetch(`${API_URL}/products/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token, role]);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  const viewFarmerProfile = async (product) => {
    if (!product.owner_username) {
      alert("Farmer information not available.");
      return;
    }
    setFarmerLoading(true);
    try {
      const res = await fetch(`${API_URL}/userprofiles/?search=${product.owner_username}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch farmer profile");
      const data = await res.json();
      setSelectedFarmer(data[0]);
    } catch (err) {
      console.error(err);
      alert("Failed to load farmer information.");
    } finally {
      setFarmerLoading(false);
    }
  };

  const closeModal = () => setSelectedFarmer(null);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="buyer-dashboard">
      <nav className="navbar">
        <div className="logo">
          <img src="/src/assets/logo.PNG" />
          <p className="logo-heading">AgriPrice</p>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen((prev) => !prev)}>
          &#9776;
        </div>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <span className="active">Products</span>
          <span>Notifications</span>
          <span>Price Predictions</span>
          <span>Profile</span>
        </div>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </nav>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.image || "https://via.placeholder.com/150"}
                  alt={product.name}
                />
              </div>
              <h3>{product.name}</h3>
              <p>
                Price:{product.price} RWF / {product.unit}
              </p>
              <p>Owner: {product.owner_username || "Unknown"}</p>
              <button onClick={() => viewFarmerProfile(product)}>View Farmer</button>
            </div>
          ))
        )}
      </div>

      {/* Farmer profile modal */}
      {selectedFarmer && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>
              &times;
            </button>
            {farmerLoading ? (
              <p>Loading farmer info...</p>
            ) : (
              <div className="farmer-profile">
                <img
                  src={selectedFarmer.profile_photo || "https://via.placeholder.com/100"}
                  alt={selectedFarmer.username}
                  className="farmer-photo"
                />
                <h3>{selectedFarmer.username}</h3>
                <p>Role: {selectedFarmer.role}</p>
                <p>Location: {selectedFarmer.location || "N/A"}</p>
                <p>Phone: {selectedFarmer.phone_number || "N/A"}</p>
                <p>Bio: {selectedFarmer.bio || "No bio provided"}</p>
                <p>Verified: {selectedFarmer.verified ? "Yes" : "No"}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
