"use client";

import { useCatalog } from "@/hooks/useCatalog";
import CategorySection from "@/components/CategorySection";

export default function CatalogView() {
  const { groupedProductsByCategory } = useCatalog();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {groupedProductsByCategory.map(({ category, products }) => (
        <CategorySection
          key={category}
          category={category}
          products={products}
        />
      ))}
    </div>
  );
}
