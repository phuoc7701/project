import React from "react";

/**
 * Props:
 *  - product {id, name, price, oldPrice, rating, reviews, image, badge}
 *  - view: 'grid' | 'list'
 */
export default function ProductCard({ product, view = "grid" }) {
  return (
    <article className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-transform hover:scale-105 ${view === "list" ? "flex gap-4" : ""}`}>
      <div className={`${view === "list" ? "w-40 flex-shrink-0" : ""}`}>
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-48 object-cover ${view === "list" ? "h-full" : ""}`}
        />
      </div>

      <div className="p-4 flex-1">
        <div className="flex items-start justify-between">
          <h3 className="font-medium text-gray-800">{product.name}</h3>
          {product.badge && <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">{product.badge}</span>}
        </div>

        <div className="mt-2 flex items-center gap-3">
          <div className="text-lg font-semibold text-blue-600">{product.price}</div>
          {product.oldPrice && <div className="text-sm text-gray-400 line-through">{product.oldPrice}</div>}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-gray-600">{"⭐".repeat(Math.round(product.rating))} <span className="text-gray-400">({product.reviews})</span></div>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg border text-sm">🛒</button>
            <button className="px-3 py-1 rounded-lg border text-sm">❤️</button>
          </div>
        </div>

        {view === "list" && <p className="mt-3 text-sm text-gray-500">Mô tả ngắn gọn: {product.description || "Sản phẩm chất lượng, giá tốt."}</p>}
      </div>
    </article>
  );
}
