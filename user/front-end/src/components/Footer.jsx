export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
        <div>
          <h4 className="text-white font-semibold mb-3">Giới thiệu</h4>
          <p>ShopNow – mua sắm nhanh chóng, tiện lợi.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Hỗ trợ</h4>
          <ul className="space-y-2">
            <li>FAQ</li>
            <li>CSKH</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Chính sách</h4>
          <ul className="space-y-2">
            <li>Thanh toán</li>
            <li>Đổi trả</li>
            <li>Bảo hành</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Liên hệ</h4>
          <p>Email: support@shopnow.com</p>
          <p>Hotline: 0123-456-789</p>
        </div>
      </div>
      <div className="text-center mt-8 text-gray-500 text-sm">
        © 2025 ShopNow. All rights reserved.
      </div>
    </footer>
  );
}
