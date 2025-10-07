import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import FarmerDashboard from "./pages/FarmerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import ProductsRedirect from "./pages/ProductsRedirect";
import Predictions from "./pages/predictions";
import Notifications from "./pages/Notifications";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

function AppWrapper() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/"; // hide navbar on login page

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<AuthPage />} />

        {/* Private Routes */}
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <ProductsRedirect />
            </PrivateRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <PrivateRoute>
              <Notifications />
            </PrivateRoute>
          }
        />
        <Route
          path="/predictions"
          element={
            <PrivateRoute>
              <Predictions />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/farmer"
          element={
            <PrivateRoute>
              <FarmerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard/buyer"
          element={
            <PrivateRoute>
              <BuyerDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return <AppWrapper />;
}
