import React, { useState } from "react";
import MarketInfo from "../components/MarketInfo";
import OrderTabs from "../components/OrderTabs";
import OrderBook from "../components/OrderBook";
import YourOrders from "../components/YourOrders";
import PlaceBid from "../components/PlaceBid";
import QuickStats from "../components/QuickStats";
import PlatformStats from "../components/PlatformStats";
import LiveOrders from "../components/LiveOrders";
import { useParams } from "react-router-dom";

export default function MarketDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-[#10141c] text-white px-6 py-4">

      {/* Main Section (3/4 : 1/4 layout) */}
      <div className="flex gap-6">
        
        {/* LEFT SIDE (3/4) */}
        <div className="flex-[3] flex flex-col gap-4">
          <MarketInfo marketId={id} />
          <OrderTabs />
          <OrderBook marketId={id} />
          <YourOrders marketId={id} />
        </div>

        {/* RIGHT SIDE (1/4) */}
        <div className="flex-[1] flex flex-col gap-4">
          <PlaceBid marketId={id} quantity={quantity} setQuantity={setQuantity} />
          <QuickStats marketId={id} />
          <PlatformStats marketId={id} />
        </div>
      </div>

      {/* Footer - Live Orders Full Width */}
      <div className="mt-20 h-100"> 
        <LiveOrders marketId={id} />
      </div>
    </div>
  );
}





