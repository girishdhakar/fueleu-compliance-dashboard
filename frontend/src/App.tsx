import React from "react";
import RoutesPage from "./pages/RoutesPage";
import ComparePage from "./pages/ComparePage";
import BankingPage from "./pages/BankingPage";
import PoolingPage from "./pages/PoolingPage";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">

        {/* 🔥 Navbar */}
        <nav className="bg-blue-600 text-white p-4 flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "underline font-bold"
                : "font-semibold"
            }
          >
            Routes
          </NavLink>

          <NavLink
            to="/compare"
            className={({ isActive }) =>
              isActive
                ? "underline font-bold"
                : "font-semibold"
            }
          >
            Compare
          </NavLink>

          <NavLink
            to="/banking"
            className={({ isActive }) =>
              isActive
                ? "underline font-bold"
                : "font-semibold"
            }
          >
            Banking
          </NavLink>

          <NavLink
            to="/pooling"
            className={({ isActive }) =>
              isActive
                ? "underline font-bold"
                : "font-semibold"
            }
          >
            Pooling
          </NavLink>

        </nav>

        {/* 🔥 Pages */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<RoutesPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/banking" element={<BankingPage />} />
            <Route path="/pooling" element={<PoolingPage />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;