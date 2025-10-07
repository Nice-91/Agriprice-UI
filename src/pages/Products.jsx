// src/pages/Products.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token") || localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    // Redirect to login if not logged in
    if (!token) {
      navigate("/");
      return;
    }

    // Optional: Restrict access based on role (farmer/buyer)
    if (!role) {
      navigate("/");
      return;
    }

    // Fetch products from API
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://agriprice-backend.onrender.com/api/products/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token, role, navigate]);

  if (loading) return <p>Loading products...</p>;
  if (!products.length) return <p>No products available.</p>;

  return (
    <div className="products-page">
      <h1>Products</h1>
      <ul className="products-list">
        {products.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> - {p.price} RWF ({p.season})
          </li>
        ))}
      </ul>
    </div>
  );
}
