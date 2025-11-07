export default function Hero() {
  return (
    <section className="relative h-[500px] flex items-center justify-center bg-gradient-to-r from-teal-300 to-blue-500 text-white overflow-hidden">
      {/* Banner */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold animate-fadeInUp">
          Khuyến mãi HOT hôm nay!
        </h1>
        <p className="text-lg">Giảm giá sốc đến 70% – nhanh tay kẻo hết!</p>
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow-md hover:scale-105 transition">
          Mua ngay
        </button>
      </div>

      {/* Flash Sale bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white/30 backdrop-blur-md p-4 flex justify-center gap-8">
        <span className="text-xl font-bold">⏰ Flash Sale còn: 02:14:55</span>
      </div>
    </section>
  );
}
