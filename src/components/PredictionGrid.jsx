import React from "react";
import { Link } from "react-router-dom";
import PredictionCard from "./PredictionCard.jsx";

// Dummy images (replace with your actual imports)
import indiaGateImage from "../assets/india-gate.jpg";
import claudeTechImage from "../assets/claude-tech.jpg";
import bezosBusinessImage from "../assets/bezos-business.jpg";
import ethereumCryptoImage from "../assets/ethereum-crypto.jpg";

const predictions = [
  {
    id: 1,
    category: "General",
    question: "Will the temperature in Delhi be above 36°C before 28 Aug...",
    volume: "₹88",
    backgroundImage: indiaGateImage,
    categoryColor: "bg-violet-500",
    resolved: false,
  },
  {
    id: 2,
    category: "Tech",
    question: "Claude 5 release before 2025 end?",
    volume: "₹4.5",
    backgroundImage: claudeTechImage,
    categoryColor: "bg-orange-500",
    resolved: false,
  },
  {
    id: 3,
    category: "Finance",
    question: "Jeff Bezos to become richest man again?",
    volume: "₹81",
    backgroundImage: bezosBusinessImage,
    categoryColor: "bg-blue-500",
    resolved: true,
    winner: "No",
  },
  {
    id: 4,
    category: "Crypto",
    question: "Ethereum above $3950 on August 29?",
    volume: "₹0",
    backgroundImage: ethereumCryptoImage,
    categoryColor: "bg-yellow-500",
    resolved: false,
  },
];

export default function PredictionGrid({ activeCategory }) {
  const filtered = activeCategory === "All"
    ? predictions
    : predictions.filter((p) => p.category === activeCategory);

  return (
    <div className="px-8 py-8">
      <div className="mb-4 text-gray-400 text-sm ">
        {filtered.length} market{filtered.length !== 1 ? "s" : ""}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
        {filtered.map((prediction) => (
          <Link
            key={prediction.id}
            to={`/market/${prediction.id}`}
            style={{ textDecoration: "none" }}
          >
            <PredictionCard prediction={prediction} />
          </Link>
        ))}
      </div>
    </div>
  );
}
