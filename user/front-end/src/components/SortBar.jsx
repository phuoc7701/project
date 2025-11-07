import React from "react";

export default function SortBar({
  view = "grid",
  onViewChange = () => {},
  sortBy = "new",
  onSortChange = () => {},
  total = 0
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
      <div className="text-sm text-gray-600">Tìm thấy <span className="font-semibold text-gray-800">{total}</span> sản phẩm</div>

      <div className="flex items-center gap-3">
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
        >
          <option value="new">Mới nhất</option>
          <option value="priceAsc">Giá: thấp → cao</option>
          <option value="priceDesc">Giá: cao → thấp</option>
          <option value="popular">Bán chạy</option>
        </select>

        <div className="flex items-center gap-2">
          <button onClick={() => onViewChange("grid")} className={`px-3 py-2 rounded-lg border ${view === "grid" ? "bg-gray-100" : ""}`}>Grid</button>
          <button onClick={() => onViewChange("list")} className={`px-3 py-2 rounded-lg border ${view === "list" ? "bg-gray-100" : ""}`}>List</button>
        </div>
      </div>
    </div>
  );
}
