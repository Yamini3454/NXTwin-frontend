import React from "react";

export default function PlaceBid({ quantity, setQuantity }) {
  return (
    <div className="bg-gradient-to-br from-[#181c24] to-[#1f2430] rounded-2xl p-6 shadow-lg border border-[#23283a]">
      <h3 className="font-semibold text-white mb-4 text-lg">Place Your Bid</h3>
      
      {/* YES/NO Buttons */}
      <div className="flex gap-3 mb-4">
        <button className="flex-1 py-2.5 rounded-lg bg-green-600/20 border border-green-500/40 text-green-300 font-semibold hover:bg-green-600/30 transition">
          ✅ YES <span className="ml-2 text-green-200">₹6.0</span>
        </button>
        <button className="flex-1 py-2.5 rounded-lg bg-red-600/20 border border-red-500/40 text-red-300 font-semibold hover:bg-red-600/30 transition">
          ❌ NO <span className="ml-2 text-red-200">₹4.0</span>
        </button>
      </div>

      {/* Price */}
      <div className="mb-3">
        <label className="text-xs text-gray-400">Price</label>
        <input type="number" value={6.0} className="w-full px-3 py-2 rounded-md bg-[#23283a] text-white mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500" readOnly />
      </div>

      {/* Quantity Selector */}
      <div className="mb-4 flex items-center justify-between">
        <label className="text-xs text-gray-400">Quantity</label>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded bg-gray-700 text-white hover:bg-gray-600 transition" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span className="px-4 font-semibold">{quantity}</span>
          <button className="px-3 py-1.5 rounded bg-gray-700 text-white hover:bg-gray-600 transition" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-1 text-sm">
        <div className="text-green-300">⚡ Instant fill: 1 share</div>
        <div className="text-gray-400">You pay: <span className="text-white font-semibold">₹6.00</span></div>
        <div className="text-gray-400">You Get (after 10% fee): <span className="text-green-300 font-semibold">₹9.60</span></div>
      </div>

      {/* Buy Button */}
      <button className="w-full py-2.5 rounded-lg bg-violet-500 text-white font-bold mt-4 hover:bg-violet-600 transition">
        🚀 Buy @ ₹6.00
      </button>
    </div>
  );
}