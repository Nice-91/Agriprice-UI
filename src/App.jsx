import React from "react";
import { Routes, Route } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import FarmerDashboard from "./pages/FarmerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/dashboard/farmer" element={<FarmerDashboard />} />
      <Route path="/dashboard/buyer" element={<BuyerDashboard />} />
    </Routes>
  );
}

export default App;
