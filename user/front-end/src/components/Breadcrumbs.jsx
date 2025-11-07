import React from "react";

export default function Breadcrumbs({ items = ["Home", "Category", "Sub-category"] }) {
  return (
    <nav className="text-sm text-gray-600 mb-4" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2">
        {items.map((it, idx) => (
          <li key={idx} className="flex items-center">
            <span className={idx === items.length - 1 ? "font-semibold text-gray-800" : ""}>
              {it}
            </span>
            {idx !== items.length - 1 && <span className="mx-2">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
