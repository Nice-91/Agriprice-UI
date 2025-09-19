import React, { useEffect, useState } from "react";
import FarmerDashboard from "./FarmerDashboard";
import BuyerDashboard from "./BuyerDashboard";

export default function Dashboard() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://agriprice-backend.onrender.com/api";

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      window.location.href = "/"; 
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_URL}/userprofile/me/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        if (res.ok) {
          setRole(data.role); 
        } else {
          console.error("Failed to fetch profile:", data);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <p>Loading your dashboard...</p>;
  }

  return (
    <div>
      {role === "farmer" ? (
        <FarmerDashboard />
      ) : role === "buyer" ? (
        <BuyerDashboard />
      ) : (
        <p>No role assigned. Please update your profile.</p>
      )}
    </div>
  );
}
