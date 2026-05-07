"use client";

import type { Product } from "@/types";
import { useCatalog } from "@/hooks/useCatalog";
import ProductCard from "./ProductCard";

interface CategorySectionProps {
  category: string;
  products: Product[];
}

export default function CategorySection({ category, products }: CategorySectionProps) {
  const { getCategoryConfig, getCategoryStyle } = useCatalog();
  const config = getCategoryConfig(category);
  const style = getCategoryStyle(category);

  return (
    <section
      id={category.toLowerCase()}
      className="mb-20 scroll-mt-20"
      aria-labelledby={`category-${category.toLowerCase()}-heading`}
    >
      <div className="flex items-end justify-between mb-6 pb-3 border-b border-gray-200">
        <div>
          <h2
            id={`category-${category.toLowerCase()}-heading`}
            className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900"
          >
            {config?.title ?? category}
          </h2>
          {config?.subtitle && (
            <p className="text-gray-500 text-sm mt-1">{config.subtitle}</p>
          )}
        </div>
        <span
          className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full ${style.bg} ${style.textColor} border ${style.border}`}
        >
          {products.length} {products.length === 1 ? "product" : "products"}
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 md:pb-0 md:overflow-visible">
        {products.map((product) => (
          <div key={product.itemname} className="flex-shrink-0 w-56 md:w-auto animate-fade-in">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
