"use client";

import { useCatalog } from "@/hooks/useCatalog";
import ProductCard from "./ProductCard";

interface RecommendedProductsProps {
  category: string;
  excludeSlug: string;
}

export default function RecommendedProducts({ category, excludeSlug }: RecommendedProductsProps) {
  const { getRecommendedProducts, getCategoryConfig, getCategoryStyle } = useCatalog();
  const products = getRecommendedProducts(category, excludeSlug);

  if (products.length === 0) return null;

  const config = getCategoryConfig(category);
  const style = getCategoryStyle(category);

  return (
    <section
      className="mt-16 pt-12 border-t border-gray-200"
      aria-labelledby="recommended-heading"
    >
      <div className="mb-6">
        <h2 id="recommended-heading" className="text-2xl font-bold text-gray-900">
          More in{" "}
          <span className={style.textColor}>{config?.title ?? category}</span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {config?.subtitle
            ? `${config.subtitle} — browse more below`
            : `Other ${category.toLowerCase()} from our catalog you might enjoy`}
        </p>
      </div>

      <div
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
        role="list"
      >
        {products.map((product) => (
          <div key={product.itemname} className="flex-shrink-0 w-56 sm:w-60" role="listitem">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {products.length > 4 && (
        <p className="mt-3 text-xs text-gray-400 text-right">Scroll to see more →</p>
      )}
    </section>
  );
}
