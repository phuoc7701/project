import React from "react";

export default function RelatedProducts({ items = [] }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3">Sản phẩm liên quan</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map(it => (
          <div key={it.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 hover:shadow-lg transition">
            <img src={it.image} alt={it.name} className="w-full h-36 object-cover rounded-lg" />
            <div className="mt-2">
              <div className="text-sm font-medium">{it.name}</div>
              <div className="text-sm text-blue-600 font-semibold">{it.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
