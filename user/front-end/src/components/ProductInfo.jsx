import React, { useState } from "react";

/**
 * Props:
 *  - product {name, brand, rating, reviews, price, oldPrice, discount, shortDesc, variants}
 *  - onAddToCart, onBuyNow
 */
export default function ProductInfo({ product, onAddToCart = () => {}, onBuyNow = () => {} }) {
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || null);

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-semibold leading-tight">{product.name}</h1>
            <div className="text-sm text-gray-500">SKU: {product.sku || "N/A"}</div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="text-yellow-500 font-semibold">{"⭐".repeat(Math.round(product.rating))}</div>
              <div className="text-sm text-gray-600">({product.reviews} reviews)</div>
            </div>
            <div className="text-sm text-gray-500">•</div>
            <a href="#" className="text-sm text-teal-600 underline">Xem cửa hàng</a>
          </div>

          <div className="flex items-end gap-4">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-blue-600">{product.price}</div>
              {product.oldPrice && <div className="text-sm text-gray-400 line-through">{product.oldPrice}</div>}
            </div>
            {product.discount && (
              <div className="ml-2 text-sm px-2 py-1 bg-pink-50 text-pink-600 rounded-full font-semibold">
                -{product.discount}%
              </div>
            )}
          </div>

          <p className="text-sm text-gray-600 mt-2">{product.shortDesc}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Chọn màu / phiên bản</div>
              <div className="flex items-center gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-3 py-2 rounded-lg border ${selectedVariant?.id === v.id ? "border-teal-500 shadow" : "border-gray-200"} text-sm`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + CTA */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="px-3 py-1 rounded-md bg-white border"
              >−</button>
              <input
                type="number"
                value={qty}
                onChange={e => setQty(Math.max(1, Number(e.target.value || 1)))}
                className="w-16 text-center bg-transparent outline-none"
              />
              <button
                onClick={() => setQty(q => q + 1)}
                className="px-3 py-1 rounded-md bg-white border"
              >+</button>
            </div>

            <div className="flex items-center gap-3 flex-1">
              <button
                onClick={() => onAddToCart(selectedVariant, qty)}
                className="flex-1 py-3 rounded-xl bg-teal-500 text-white font-semibold hover:shadow-lg transition"
                style={{ boxShadow: "0 6px 20px rgba(59,182,176,0.18)" }}
              >
                🛒 Thêm vào giỏ
              </button>

              <button
                onClick={() => onBuyNow(selectedVariant, qty)}
                className="py-3 px-5 rounded-xl bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold hover:scale-[1.01] transition"
                style={{ boxShadow: "0 6px 20px rgba(244,114,182,0.12)" }}
              >
                ⚡ Mua ngay
              </button>
            </div>
          </div>

          {/* Extra info */}
          <div className="mt-4 text-sm text-gray-500 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div>🚚 Vận chuyển: Miễn phí (2-5 ngày)</div>
            <div>🔁 Đổi trả: 15 ngày</div>
            <div>📦 Tình trạng: {product.stock > 0 ? "Còn hàng" : "Hết hàng"}</div>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed left-0 right-0 bottom-0 md:hidden p-4 bg-white/90 backdrop-blur-sm border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex gap-3">
          <button className="flex-1 py-3 rounded-xl bg-teal-500 text-white font-semibold">🛒 Thêm</button>
          <button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold">⚡ Mua</button>
        </div>
      </div>
    </div>
  );
}
