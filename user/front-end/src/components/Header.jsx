import { ShoppingCart, Heart, Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/60 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="/" className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 text-transparent bg-clip-text">
          ShopNow
        </a>

        {/* Search */}
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          className="w-1/2 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-600">
          <ShoppingCart className="cursor-pointer hover:text-blue-500" />
          <Heart className="cursor-pointer hover:text-pink-500" />
          <Bell className="cursor-pointer hover:text-yellow-500" />
          <User className="cursor-pointer hover:text-teal-500" />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex justify-center gap-8 py-2 text-sm font-medium text-gray-700">
        <a href="/" className="hover:text-blue-500">Home</a>
        <a href="/" className="hover:text-blue-500">Danh mục</a>
        <a href="/" className="hover:text-blue-500">Khuyến mãi</a>
        <a href="/" className="hover:text-blue-500">Cửa hàng</a>
        <a href="/" className="hover:text-blue-500">Hỗ trợ</a>
      </nav>
    </header>
  );
}
