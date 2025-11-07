import React from "react";

export default function Pagination({ page = 1, totalPages = 1, onPageChange = () => {} }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="px-3 py-2 rounded-lg border"
        disabled={page === 1}
      >
        Prev
      </button>

      {pages.map(p => (
        <button key={p} onClick={() => onPageChange(p)} className={`px-3 py-2 rounded-lg border ${p === page ? "bg-teal-600 text-white" : ""}`}>
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className="px-3 py-2 rounded-lg border"
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}
