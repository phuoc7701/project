import React from "react";

export default function SellerInfo({ seller = {} }) {
  return (
    <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
          <img src={seller.logo} alt={seller.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="font-medium">{seller.name}</div>
          <div className="text-sm text-gray-500">Rating cửa hàng: {seller.rating} / 5</div>
        </div>
        <div>
          <button className="px-3 py-2 rounded-lg border">Xem cửa hàng</button>
        </div>
      </div>
    </div>
  );
}
