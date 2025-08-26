import React from "react";

export default function PredictionCardActions() {
  return (
    <div className="flex gap-2 mt-2">
      <button className="flex-1 py-2 rounded bg-green-900 text-green-300 font-semibold">
        Yes <span className="ml-2 text-green-200">₹5.00</span>
      </button>
      <button className="flex-1 py-2 rounded bg-red-900 text-red-300 font-semibold">
        No <span className="ml-2 text-red-200">₹5.00</span>
      </button>
    </div>
  );
}