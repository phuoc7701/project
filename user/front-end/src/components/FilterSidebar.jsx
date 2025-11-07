import React, { useState } from "react";

export default function FilterSidebar({
  filters = {},
  onChange = () => {},
  mobileOpen = false,
  onClose = () => {},
}) {
  const [local, setLocal] = useState({
    categories: new Set(),
    brands: new Set(),
    priceFrom: "",
    priceTo: "",
    ratingGte: 0,
    discountOnly: false,
    ...filters,
  });

  function toggleSet(key, val) {
    setLocal((prev) => {
      const s = new Set(prev[key]);
      if (s.has(val)) s.delete(val);
      else s.add(val);
      const next = { ...prev, [key]: s };
      onChange(next);
      return next;
    });
  }

  function updateNumber(key, val) {
    setLocal((prev) => {
      const next = { ...prev, [key]: val };
      onChange(next);
      return next;
    });
  }

  const sampleCategories = [
    "Điện thoại",
    "Laptop",
    "Thời trang",
    "Nhà cửa",
    "Thể thao",
  ];
  const sampleBrands = ["Apple", "Samsung", "Xiaomi", "Sony", "Nike"];

  const content = (
    <aside className="w-72 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
      <h3 className="font-semibold mb-3">Bộ lọc</h3>

      {/* Categories */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Danh mục</h4>
        <ul className="space-y-2 text-sm">
          {sampleCategories.map((cat) => (
            <li key={cat}>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={local.categories.has(cat)}
                  onChange={() => toggleSet("categories", cat)}
                  className="accent-teal-500"
                />
                <span>{cat}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Khoảng giá</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Từ"
            value={local.priceFrom}
            onChange={(e) => updateNumber("priceFrom", e.target.value)}
            className="w-1/2 px-3 py-2 rounded-lg border border-gray-200 text-sm"
          />
          <input
            type="number"
            placeholder="Đến"
            value={local.priceTo}
            onChange={(e) => updateNumber("priceTo", e.target.value)}
            className="w-1/2 px-3 py-2 rounded-lg border border-gray-200 text-sm"
          />
        </div>
      </div>

      {/* Brand */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Thương hiệu</h4>
        <ul className="space-y-2 text-sm">
          {sampleBrands.map((b) => (
            <li key={b}>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={local.brands.has(b)}
                  onChange={() => toggleSet("brands", b)}
                  className="accent-teal-500"
                />
                <span>{b}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      {/* Rating */}
      <div className="mb-4">
        <h4 className="text-sm font-medium mb-2">Đánh giá</h4>
        <select
          value={local.ratingGte}
          onChange={(e) => updateNumber("ratingGte", Number(e.target.value))}
          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
        >
          <option value={0}>Mọi đánh giá</option>
          <option value={4}>⭐⭐⭐⭐ & up</option>
          <option value={3}>⭐⭐⭐ & up</option>
          <option value={2}>⭐⭐ & up</option>
        </select>
      </div>

      {/* Discount */}
      <div className="mb-4 flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={local.discountOnly}
            onChange={(e) => updateNumber("discountOnly", e.target.checked)}
            className="accent-teal-500"
          />
          <span>Chỉ hiện khuyến mãi</span>
        </label>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => {
            onChange(local);
          }}
          className="flex-1 px-3 py-2 rounded-lg bg-teal-600 text-white"
        >
          Áp dụng
        </button>
        <button
          onClick={() => {
            const reset = {
              categories: new Set(),
              brands: new Set(),
              priceFrom: "",
              priceTo: "",
              ratingGte: 0,
              discountOnly: false,
            };
            setLocal(reset);
            onChange(reset);
          }}
          className="px-3 py-2 rounded-lg border border-gray-200"
        >
          Xóa
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div
        className={`fixed left-0 top-0 bottom-0 z-50 transform transition-transform md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } w-72`}
      >
        <div className="p-4">
          {content}
          <div className="text-right mt-2">
            <button
              className="px-3 py-2 bg-white rounded-lg border"
              onClick={onClose}
            >
              Đóng
            </button>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:block">{content}</div>
    </>
  );
}
