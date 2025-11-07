import React from "react";

export default function Reviews({ reviews = [] }) {
  return (
    <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <h3 className="text-lg font-semibold mb-3">Đánh giá & bình luận</h3>

      {/* Rating summary */}
      <div className="flex gap-6 pb-4 border-b mb-4">
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold">{(reviews.reduce((s, r) => s + r.rating, 0) / Math.max(1, reviews.length)).toFixed(1)}</div>
          <div className="text-sm text-gray-500">trên 5</div>
        </div>
        <div className="flex-1">
          { [5,4,3,2,1].map(star => {
            const count = reviews.filter(r => Math.round(r.rating) === star).length;
            const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-sm mb-2">
                <div className="w-10 text-sm">{star}⭐</div>
                <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div style={{ width: `${pct}%` }} className="h-3 bg-teal-400 rounded-full" />
                </div>
                <div className="w-12 text-right text-xs text-gray-500">{count}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {reviews.map((r, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-sm font-semibold">{r.user[0]}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="font-medium">{r.user}</div>
                <div className="text-sm text-gray-400">{r.date}</div>
              </div>
              <div className="text-sm text-yellow-500">{"⭐".repeat(Math.round(r.rating))}</div>
              <p className="text-sm text-gray-700 mt-1">{r.text}</p>
              {r.images?.length > 0 && (
                <div className="mt-2 flex gap-2">
                  {r.images.map((img, idx) => <img key={idx} src={img} alt="" className="w-20 h-20 object-cover rounded-md" />)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Review form placeholder */}
      <div className="mt-6 text-sm text-gray-500">
        ※ Form đánh giá sẽ hiển thị cho người đã mua sản phẩm.
      </div>
    </div>
  );
}
