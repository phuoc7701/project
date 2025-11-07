import React from "react";

export default function RecommendedBanner({ title = "Sponsored / Gợi ý" }) {
  return (
    <div className="my-8 p-4 rounded-2xl bg-gradient-to-r from-white to-gray-50 border border-gray-100 flex items-center justify-between">
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-gray-600">Sản phẩm được tài trợ hoặc những gợi ý phù hợp với bạn.</p>
      </div>
      <div className="hidden sm:block">
        <img src="https://via.placeholder.com/140x70" alt="sponsored" className="rounded-md" />
      </div>
    </div>
  );
}
