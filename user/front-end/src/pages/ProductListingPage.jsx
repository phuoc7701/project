import { useState } from "react";
import Breadcrumbs from "../components/Breadcrumbs";
import FilterSidebar from "../components/FilterSidebar";
import SortBar from "../components/SortBar";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import RecommendedBanner from "../components/RecommendedBanner";
import Header from "../components/Header";

export default function ProductListingPage() {
  // state cho filter, sort, view, pagination
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filterState, setFilterState] = useState({});
  const [view, setView] = useState("grid"); // "grid" | "list"
  const [sortBy, setSortBy] = useState("popular");
  const [page, setPage] = useState(1);
  const perPage = 8;

  // mock data
  const products = [
    { id: 1, name: "iPhone 15 Pro", price: 29990000, image: "/images/iphone15.jpg" },
    { id: 2, name: "Samsung S24 Ultra", price: 27490000, image: "/images/s24ultra.jpg" },
    { id: 3, name: "Xiaomi 14", price: 17990000, image: "/images/xiaomi14.jpg" },
    { id: 4, name: "Oppo Find X7", price: 19490000, image: "/images/oppo.jpg" },
    // thêm nhiều sp khác...
  ];

  // lọc + sort (tạm thời mock: chưa có filterState thật)
  let filtered = [...products];
  if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);

  // phân trang
  const totalPages = Math.ceil(filtered.length / perPage);
  const start = (page - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  return (
    <div className="min-h-screen bg-gray-50 pt-[100px]">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={["Home", "Danh mục", "Điện thoại"]} />

        {/* Header nhỏ */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold">Điện thoại</h1>
          <div className="md:hidden">
            <button
              className="px-3 py-2 rounded-lg border"
              onClick={() => setMobileFilterOpen(true)}
            >
              Bộ lọc
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">
          {/* Sidebar */}
          <FilterSidebar
            onChange={setFilterState}
            mobileOpen={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
          />

          {/* Main content */}
          <main>
            <SortBar
              view={view}
              onViewChange={v => setView(v)}
              sortBy={sortBy}
              onSortChange={s => setSortBy(s)}
              total={filtered.length}
            />

            <ProductGrid products={pageItems} view={view} />

            <div className="mt-6">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={p => setPage(p)}
              />
            </div>

            <RecommendedBanner title="Gợi ý cho bạn" />
          </main>
        </div>
      </div>
    </div>
  );
}
