import React from "react";

export default function YourOrders() {
  return (
    <div className="bg-[#181c24] rounded-xl p-4 shadow-lg border border-[#23283a]">
      <span className="font-semibold">Your Orders</span>
      <div className="flex flex-col items-center justify-center h-32">
        <span className="text-3xl text-gray-500 mb-2">⏳</span>
        <div className="font-semibold text-gray-300">No orders yet</div>
        <div className="text-xs text-gray-400">Your order history will appear here</div>
      </div>
    </div>
  );
}