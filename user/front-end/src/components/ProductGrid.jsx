import React from "react";
import ProductCard from "./ProductCard";

/**
 * Props:
 *  - products: array
 *  - view: 'grid' | 'list'
 */
export default function ProductGrid({ products = [], view = "grid" }) {
  if (view === "list") {
    return (
      <div className="space-y-4">
        {products.map(p => <ProductCard key={p.id} product={p} view="list" />)}
      </div>
    );
  }

  // grid view
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map(p => <ProductCard key={p.id} product={p} view="grid" />)}
    </div>
  );
}
