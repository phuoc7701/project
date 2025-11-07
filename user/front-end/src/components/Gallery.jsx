import React, { useState } from "react";

/**
 * Props:
 *  - images: array of image urls
 *  - initial = 0
 */
export default function Gallery({ images = [], initial = 0 }) {
  const [index, setIndex] = useState(initial);

  return (
    <div className="w-full">
      {/* Main image */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="relative">
          <img
            src={images[index]}
            alt={`Product ${index + 1}`}
            className="w-full h-[520px] object-contain bg-white"
            style={{ transition: "transform .25s ease" }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
          {/* simple zoom text (replace with real zoom / lightbox lib) */}
          <div className="absolute top-3 right-3 bg-white/70 px-3 py-1 rounded-lg text-sm">Click to zoom</div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex items-center gap-3 overflow-x-auto">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`flex-shrink-0 rounded-xl border ${i === index ? "border-teal-500 shadow-md" : "border-gray-200"} overflow-hidden`}
            style={{ width: 92, height: 92 }}
          >
            <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
