import React from "react";

export default function MarketInfo() {
  return (
    <div className="flex justify-between items-center bg-gradient-to-br from-[#181c24] to-[#1f2430] rounded-2xl p-8 mb-6 shadow-lg border border-[#23283a] transition hover:shadow-xl">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-violet-600/80 px-3 py-1 rounded-full text-xs font-semibold">General</span>
          <span className="bg-gray-700/70 px-3 py-1 rounded-full text-xs">🔴 Live • 1 Participant</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-snug text-white">
          Will the temperature in Delhi be above 36°C before 28 Aug 3:00PM?
        </h2>
        <div className="text-sm text-gray-400 mb-3">⏳ Ends 8/28/2025</div>
        <p className="text-base text-gray-300">Make the correct prediction and win big!</p>
      </div>

      <div className="bg-[#1c212d] rounded-xl p-6 shadow-inner border border-[#2b3245] flex flex-col items-center min-w-[200px]">
        <div className="text-gray-400 text-sm mb-1">Hi, Yamini</div>
        <div className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
          ₹1095.50
        </div>
        <div className="text-xs text-gray-400">Remaining balance</div>
      </div>
    </div>
  );
}



