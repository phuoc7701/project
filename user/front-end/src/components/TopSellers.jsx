const shops = [
  { id: 1, name: "TechWorld", rating: 4.9, logo: "https://via.placeholder.com/100" },
  { id: 2, name: "FashionHub", rating: 4.8, logo: "https://via.placeholder.com/100" },
  { id: 3, name: "HomeStore", rating: 4.7, logo: "https://via.placeholder.com/100" },
  { id: 4, name: "SportyLife", rating: 4.6, logo: "https://via.placeholder.com/100" },
];

export default function TopSellers() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Cửa hàng uy tín</h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {shops.map((shop) => (
          <div
            key={shop.id}
            className="min-w-[200px] bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:rotate-1 transition p-6 flex flex-col items-center"
          >
            <img src={shop.logo} alt={shop.name} className="w-20 h-20 rounded-full mb-4" />
            <h3 className="font-medium">{shop.name}</h3>
            <p className="text-yellow-500 font-semibold">⭐ {shop.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
