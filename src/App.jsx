import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CategoryFilters from "./components/CategoryFilters";
import PredictionGrid from "./components/PredictionGrid";
import MarketDetails from "./Pages/MarketDetails";
import Login from "./components/Login";
import Register from "./components/Register";
import { AuthProvider } from "./context/AuthContext"; 

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#10141c]">
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <CategoryFilters
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                  />
                  <PredictionGrid activeCategory={activeCategory} />
                </>
              }
            />
            <Route path="/market/:id" element={<MarketDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

