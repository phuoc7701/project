const recommended = [
  { id: 1, name: "Loa Bluetooth", price: "850.000₫", img: "https://via.placeholder.com/200" },
  { id: 2, name: "Ghế Gaming", price: "3.200.000₫", img: "https://via.placeholder.com/200" },
  { id: 3, name: "Kem dưỡng da", price: "450.000₫", img: "https://via.placeholder.com/200" },
  { id: 4, name: "Áo thể thao", price: "320.000₫", img: "https://via.placeholder.com/200" },
];

export default function Recommended() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Gợi ý cho bạn</h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {recommended.map((item) => (
          <div
            key={item.id}
            className="min-w-[220px] bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition"
          >
            <img src={item.img} alt={item.name} className="w-full h-40 object-cover rounded-t-xl" />
            <div className="p-4">
              <h3 className="font-medium">{item.name}</h3>
              <p className="text-blue-600 font-semibold">{item.price}</p>
              <button className="mt-2 w-full py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600">
                Thêm vào giỏ
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
