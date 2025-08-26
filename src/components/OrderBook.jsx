import React from "react";

// Example data, replace with dynamic data as needed
const yesOrders = [
  { price: 6.0, quantity: 10 },
  { price: 5.5, quantity: 3 },
  { price: 3.0, quantity: 5 },
  { price: 2.0, quantity: 1 },
];
const noOrders = [
  { price: 6.5, quantity: 10 },
  { price: 9.5, quantity: 4 },
  { price: 5.0, quantity: 5 },
  { price: 3.0, quantity: 1 },
];

// Find max quantity for slider width calculation
const maxYes = Math.max(...yesOrders.map(o => o.quantity), 1);
const maxNo = Math.max(...noOrders.map(o => o.quantity), 1);

export default function OrderBook() {
  return (
    <div className="bg-[#181c24] rounded-xl p-4 mb-4 shadow-[0_4px_24px_rgba(0,0,0,0.5)] border border-[#23283a]">
      <div className="flex gap-8">
        {/* YES Orders */}
        <div className="flex-1">
          <div className="text-green-300 font-semibold mb-2">PRICE</div>
          <div className="text-xs text-gray-400 mb-1">Available YES Orders</div>
          <div>
            {yesOrders.map((order, idx) => (
              <div key={idx} className="flex items-center mb-2">
                <span className="text-green-300 w-16">{`₹${order.price.toFixed(2)}`}</span>
                <div className="flex-1 mx-2 h-4 bg-green-900 rounded relative">
                  <div
                    className="absolute left-0 top-0 h-4 bg-green-500 rounded"
                    style={{
                      width: `${(order.quantity / maxYes) * 100}%`,
                      transition: "width 0.3s",
                    }}
                  />
                </div>
                <span className="text-green-300 font-bold w-6 text-right">{order.quantity}</span>
              </div>
            ))}
          </div>
        </div>
        {/* NO Orders */}
        <div className="flex-1">
          <div className="text-red-300 font-semibold mb-2">PRICE</div>
          <div className="text-xs text-gray-400 mb-1">Available NO Orders</div>
          <div>
            {noOrders.map((order, idx) => (
              <div key={idx} className="flex items-center mb-2">
                <span className="text-red-300 w-16">{`₹${order.price.toFixed(2)}`}</span>
                <div className="flex-1 mx-2 h-4 bg-red-900 rounded relative">
                  <div
                    className="absolute left-0 top-0 h-4 bg-red-500 rounded"
                    style={{
                      width: `${(order.quantity / maxNo) * 100}%`,
                      transition: "width 0.3s",
                    }}
                  />
                </div>
                <span className="text-red-300 font-bold w-6 text-right">{order.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}