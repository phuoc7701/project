import React from "react";
import Gallery from "../components/Gallery";
import ProductInfo from "../components/ProductInfo";
import ProductTabs from "../components/ProductTabs";
import Reviews from "../components/Reviews";
import RelatedProducts from "../components/RelatedProducts";
import SellerInfo from "../components/SellerInfo";
import Breadcrumbs from "../components/Breadcrumbs"; // reuse
import Footer from "../components/Footer"; // reuse

export default function ProductDetailPage() {
  // mock product
  const product = {
    name: "Smartphone XYZ Pro",
    brand: "BrandX",
    rating: 4.5,
    reviews: 256,
    price: "18.990.000₫",
    oldPrice: "22.990.000₫",
    discount: 17,
    shortDesc: "Smartphone cao cấp, chip mạnh, camera 108MP, pin 5000mAh.",
    sku: "XYZ-PRO-2025",
    variants: [
      { id: "black", label: "Đen" },
      { id: "white", label: "Trắng" },
      { id: "blue", label: "Xanh" },
    ],
    stock: 30,
  };

  const images = [
    "https://picsum.photos/seed/p1/1000/1000",
    "https://picsum.photos/seed/p2/1000/1000",
    "https://picsum.photos/seed/p3/1000/1000",
    "https://picsum.photos/seed/p4/1000/1000",
  ];

  const specs = [
    { label: "Màn hình", value: "6.7 inch OLED" },
    { label: "CPU", value: "Octa-core 3.2GHz" },
    { label: "RAM", value: "12 GB" },
    { label: "Bộ nhớ", value: "256 GB" },
    { label: "Pin", value: "5000 mAh" },
  ];

  const reviews = [
    { user: "An", rating: 5, date: "2025-08-01", text: "Sản phẩm tuyệt vời!", images: [] },
    { user: "Bình", rating: 4, date: "2025-07-28", text: "Máy tốt, giao nhanh.", images: ["https://picsum.photos/seed/r1/200/200"] },
    { user: "Chi", rating: 5, date: "2025-07-12", text: "Camera quá ổn!", images: [] },
  ];

  const related = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    name: `Sản phẩm liên quan ${i + 1}`,
    price: `${(9_900_000 + i * 500_000).toLocaleString()}₫`,
    image: `https://picsum.photos/seed/rel${i}/400/400`,
  }));

  const seller = {
    name: "BrandX Official",
    logo: "https://picsum.photos/seed/shop/200/200",
    rating: 4.8,
  };

  function handleAddToCart(variant, qty) {
    alert(`Added ${qty} x ${product.name} (${variant?.label || "default"}) to cart`);
  }
  function handleBuyNow(variant, qty) {
    alert(`Buy now: ${qty} x ${product.name}`);
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* optional Header here */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={["Home", "Điện thoại", "Smartphone XYZ Pro"]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <Gallery images={images} />
          <ProductInfo product={product} onAddToCart={handleAddToCart} onBuyNow={handleBuyNow} />
        </div>

        <ProductTabs description={product.shortDesc + " " + product.shortDesc} specs={specs} warranty={"Bảo hành 12 tháng"} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <Reviews reviews={reviews} />
            <RelatedProducts items={related} />
          </div>

          <div>
            <SellerInfo seller={seller} />
            {/* additional widgets: shipping estimator, policies... */}
            <div className="mt-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="font-medium mb-2">Chính sách & vận chuyển</h4>
              <p className="text-sm text-gray-600">Miễn phí giao hàng cho đơn hàng trên 500.000₫. Hoàn trả trong 15 ngày.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
