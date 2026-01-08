import { Routes, Route, Navigate } from "react-router-dom";
import Master from "./components/Master.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";

export default function App() {
  return (
    <Routes>
      {/* Root page */}
      <Route path="/" element={<Master />} />

      {/* Remaining pages */}
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />

      {/* Optional: redirect unknown routes to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
