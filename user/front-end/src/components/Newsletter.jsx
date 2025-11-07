export default function Newsletter() {
  return (
    <section className="max-w-7xl mx-auto py-16 px-6 text-center">
      <div className="bg-gradient-to-r from-yellow-400 to-pink-400 rounded-2xl p-10 shadow-lg">
        <h2 className="text-3xl font-bold text-white mb-4">
          Nhận ưu đãi đặc biệt qua email 📩
        </h2>
        <p className="text-white/90 mb-6">
          Đăng ký ngay để không bỏ lỡ các chương trình khuyến mãi hot!
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Nhập email của bạn"
            className="w-full md:w-1/2 px-4 py-3 rounded-xl border-0 outline-none"
          />
          <button className="px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700">
            Đăng ký
          </button>
        </div>
        <div className="flex justify-center gap-6 mt-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg"
            alt="App Store"
            className="h-10"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
            className="h-10"
          />
        </div>
      </div>
    </section>
  );
}
