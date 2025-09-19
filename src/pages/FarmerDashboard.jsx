import React, { useEffect, useState } from "react";
import "../index.css";

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    unit: "kg",
    description: "",
    season: "all",
    image: null,
    id: null,
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [loggedUser, setLoggedUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const API_URL = "https://agriprice-backend.onrender.com/api";

  const fetchWithToken = async (url, options = {}) => {
    let token = localStorage.getItem("access_token") || localStorage.getItem("token");
    let res = await fetch(url, {
      ...options,
      headers: { ...(options.headers || {}), Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) {
        window.location.href = "/";
        return;
      }
      const refreshRes = await fetch(`${API_URL}/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: refreshToken }),
      });
      const refreshData = await refreshRes.json();
      if (refreshRes.ok) {
        localStorage.setItem("access_token", refreshData.access);
        res = await fetchWithToken(url, options);
      } else {
        window.location.href = "/";
      }
    }
    return res;
  };

  const loadUser = async () => {
    try {
      const res = await fetchWithToken(`${API_URL}/users/me/`);
      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      setLoggedUser((data.username || "").trim().toLowerCase());
      if (data.role !== "farmer") {
        alert("Access denied: Only farmers can access this page.");
        window.location.href = "/";
      }
    } catch (err) {
      console.error(err);
      window.location.href = "/";
    }
  };

  const loadProducts = async () => {
    try {
      const res = await fetchWithToken(`${API_URL}/products/`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    loadUser().then(loadProducts);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files && files.length > 0 ? files[0] : value,
    }));
  };

  const isProductOwner = (product) => {
    return loggedUser && product.owner_username && loggedUser === product.owner_username.trim().toLowerCase();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "id") return;
        if (key === "image" && value) data.append("image", value);
        else if (value !== null) data.append(key, value);
      });
      let url = `${API_URL}/products/`;
      let method = "POST";
      if (formData.id) {
        url += `${formData.id}/`;
        method = "PUT";
      }
      const res = await fetchWithToken(url, { method, body: data });
      const result = await res.json();
      if (res.ok) {
        alert(`Product ${formData.id ? "updated" : "added"} successfully!`);
        setFormData({ name: "", price: "", unit: "kg", description: "", season: "all", image: null, id: null });
        loadProducts();
      } else {
        alert("Error: " + JSON.stringify(result));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (product) => {
    if (!isProductOwner(product)) {
      alert("You cannot edit this product. Only the owner can edit it.");
      return;
    }
    setFormData({
      name: product.name,
      price: product.price,
      unit: product.unit,
      description: product.description,
      season: product.season,
      image: null,
      id: product.id,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (product) => {
    if (!isProductOwner(product)) {
      alert("You cannot delete this product. Only the owner can delete it.");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetchWithToken(`${API_URL}/products/${product.id}/`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== product.id));
        alert("Product deleted successfully!");
      } else {
        alert("Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="load-message">Loading your products...</div>;

  return (
    <div className="farmer-dashboard">
      <nav className="navbar">
        <div className="logo">
          <img src="/src/assets/logo.PNG" alt="logo" />
          <p className="logo-heading">AgriPrice</p>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen((prev) => !prev)}>
          &#9776;
        </div>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <span>Products</span>
          <span>Notifications</span>
          <span>Price Predictions</span>
          <span>Profile</span>
        </div>
      </nav>
      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{formData.id ? "Edit Product" : "Add a Product"}</h2>
        <input name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price (RWF)" value={formData.price} onChange={handleChange} required />
        <select name="unit" value={formData.unit} onChange={handleChange}>
          <option value="kg">Kilogram</option>
          <option value="ton">Ton</option>
        </select>
        <select name="season" value={formData.season} onChange={handleChange}>
          <option value="rainy">Rainy</option>
          <option value="dry">Dry</option>
          <option value="all">All-season</option>
        </select>
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
        <input name="image" type="file" accept="image/*" onChange={handleChange} />
        <button type="submit">{formData.id ? "Save Changes" : "Add Product"}</button>
      </form>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image_url || "https://via.placeholder.com/150?text=No+Image"} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p>
                {product.price} RWF / {product.unit}
              </p>
              <p>Season: {product.season}</p>
              <p>Owner: {product.owner_username || "Unknown"}</p>
              <p>{product.description}</p>
              <p>Created: {new Date(product.created_at).toLocaleDateString()}</p>
              <div className="product-actions">
                <button className={`edit ${isProductOwner(product) ? "active" : "disabled"}`} type="button" onClick={() => handleEditClick(product)}>Edit</button>
                <button className={`delete ${isProductOwner(product) ? "active" : "disabled"}`} type="button" onClick={() => handleDelete(product)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
