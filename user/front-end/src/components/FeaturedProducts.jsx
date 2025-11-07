const products = [
  { id: 1, name: "iPhone 15", price: "25.000.000₫", rating: 5, img: "https://via.placeholder.com/200" },
  { id: 2, name: "MacBook Pro", price: "45.000.000₫", rating: 4, img: "https://via.placeholder.com/200" },
  { id: 3, name: "Áo Hoodie", price: "650.000₫", rating: 4, img: "https://via.placeholder.com/200" },
  { id: 4, name: "Tai nghe AirPods", price: "4.500.000₫", rating: 5, img: "https://via.placeholder.com/200" },
];

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Sản phẩm nổi bật</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden">
            <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-medium">{p.name}</h3>
              <p className="text-blue-600 font-semibold">{p.price}</p>
              <p>{"⭐".repeat(p.rating)}</p>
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
