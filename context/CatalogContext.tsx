"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Product, GroupedCategory, CategoryConfig, CategoryStyle } from "@/types";
import { products as rawProducts } from "@/data/products";
import { getCategoryConfig } from "@/data/categories";
import {
  getAllCategories,
  groupProductsByCategory,
  getProductBySlug,
  getRecommendedProducts,
  getCategoryStyle,
} from "@/utils/products";

export interface CatalogContextValue {
  products: Product[];
  categories: string[];
  groupedProductsByCategory: GroupedCategory[];
  getProductBySlug: (slug: string) => Product | undefined;
  getRecommendedProducts: (category: string, excludeSlug: string) => Product[];
  getCategoryConfig: (key: string) => CategoryConfig | undefined;
  getCategoryStyle: (key: string) => CategoryStyle;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const value = useMemo<CatalogContextValue>(
    () => ({
      products: rawProducts,
      categories: getAllCategories(),
      groupedProductsByCategory: groupProductsByCategory(rawProducts),
      getProductBySlug,
      getRecommendedProducts,
      getCategoryConfig,
      getCategoryStyle,
    }),
    []
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog() must be called inside a <CatalogProvider>.");
  return ctx;
}
