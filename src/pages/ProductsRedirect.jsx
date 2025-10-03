import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductsRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role"); 
    
    if (role === "buyer") navigate("/dashboard/buyer");
    else if (role === "farmer") navigate("/dashboard/farmer");
    else navigate("/"); 
  }, [navigate]);

  return null; 
}
