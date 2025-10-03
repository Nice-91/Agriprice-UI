import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Predictions from "./pages/predictions";
import Notifications from "./pages/Notifications";
import "./style.css"; // import CSS once

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Predictions />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}
