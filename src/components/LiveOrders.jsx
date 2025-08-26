import React from "react";

export default function LiveOrders() {
  return (
    <div className="bg-[#181c24] rounded-xl p-4 mb-4 shadow-lg border border-[#23283a] h-90">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-semibold">Live Orders</span>
        <span className="bg-gray-700 px-2 py-1 rounded-full text-xs">Real time</span>
      </div>
      <div className="text-xs text-gray-400 mb-4">Latest betting activity on this market</div>
      <div className="flex flex-col items-center justify-center h-32">
        <span className="text-3xl text-gray-500 mb-2">👥</span>
        <div className="font-semibold text-gray-300">No orders yet</div>
        <div className="text-xs text-gray-400">Be the first to place an order on this market!</div>
      </div>
    </div>
  );
}