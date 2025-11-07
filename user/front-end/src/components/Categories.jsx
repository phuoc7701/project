const categories = [
  { name: "Điện thoại", icon: "📱" },
  { name: "Laptop", icon: "💻" },
  { name: "Thời trang", icon: "👗" },
  { name: "Nhà cửa", icon: "🏠" },
  { name: "Thể thao", icon: "⚽" },
  { name: "Làm đẹp", icon: "💄" },
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Danh mục sản phẩm</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-6 bg-white shadow-sm rounded-xl border border-gray-100 hover:shadow-lg hover:border-teal-400 transition"
          >
            <span className="text-4xl">{cat.icon}</span>
            <p className="mt-2 font-medium">{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
