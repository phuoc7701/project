import React, { useState } from "react";

export default function ProductTabs({ description = "", specs = [], warranty = "" }) {
  const [tab, setTab] = useState("desc");
  return (
    <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex gap-3 border-b pb-3 mb-4">
        <button className={`px-3 py-2 ${tab === "desc" ? "border-b-2 border-teal-500" : ""}`} onClick={() => setTab("desc")}>Mô tả</button>
        <button className={`px-3 py-2 ${tab === "spec" ? "border-b-2 border-teal-500" : ""}`} onClick={() => setTab("spec")}>Thông số</button>
        <button className={`px-3 py-2 ${tab === "warranty" ? "border-b-2 border-teal-500" : ""}`} onClick={() => setTab("warranty")}>Bảo hành</button>
      </div>

      <div>
        {tab === "desc" && <div className="text-sm text-gray-700">{description}</div>}
        {tab === "spec" && (
          <table className="w-full text-sm">
            <tbody>
              {specs.map((s, i) => (
                <tr key={i} className="border-b">
                  <td className="py-2 w-1/3 font-medium text-gray-600">{s.label}</td>
                  <td className="py-2 text-gray-700">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === "warranty" && <div className="text-sm text-gray-700">{warranty}</div>}
      </div>
    </div>
  );
}
