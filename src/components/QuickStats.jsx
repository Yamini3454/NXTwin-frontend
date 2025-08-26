import React from "react";

export default function QuickStats() {
  return (
    <div className="bg-[#181c24] rounded-lg p-4 mb-4 shadow-[0_4px_24px_rgba(0,0,0,0.5)] border border-[#23283a]">
      <div className="font-semibold mb-2 text-white">Quick Stats</div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">Market ID</span>
        <span className="text-white">8057/cob</span>
      </div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">Yes Price</span>
        <span className="bg-green-900 text-green-300 px-2 py-0.5 rounded-full">₹6</span>
      </div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">No Price</span>
        <span className="bg-red-900 text-red-300 px-2 py-0.5 rounded-full">₹4.00</span>
      </div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">Volume</span>
        <span className="bg-green-900 text-green-300 px-2 py-0.5 rounded-full">₹88</span>
      </div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">Expires</span>
        <span className="bg-red-900 text-red-300 px-2 py-0.5 rounded-full">Ends 8/28/2025</span>
      </div>
    </div>
  );
}