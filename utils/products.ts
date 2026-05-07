import { Product, CategoryStyle, GroupedCategory } from "@/types";
import { products } from "@/data/products";
import { categories, getCategoryConfig } from "@/data/categories";

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => slugify(p.itemname) === slug);
}

export function getRecommendedProducts(
  category: string,
  excludeSlug: string
): Product[] {
  return products.filter(
    (p) => p.category === category && slugify(p.itemname) !== excludeSlug
  );
}

export function getAllCategories(): string[] {
  const inProducts = new Set(products.map((p) => p.category));
  const ordered = categories
    .filter((c) => inProducts.has(c.key))
    .map((c) => c.key);
  const extras = [...inProducts].filter((k) => !ordered.includes(k));
  return [...ordered, ...extras];
}


export function groupProductsByCategory(
  productList: Product[]
): GroupedCategory[] {
  const map = new Map<string, Product[]>();
  for (const product of productList) {
    const group = map.get(product.category);
    if (group) {
      group.push(product);
    } else {
      map.set(product.category, [product]);
    }
  }

  const ordered = categories
    .filter((c) => map.has(c.key))
    .map((c) => ({ category: c.key, products: map.get(c.key)! }));

  const extras = [...map.entries()]
    .filter(([k]) => !categories.some((c) => c.key === k))
    .map(([category, prods]) => ({ category, products: prods }));

  return [...ordered, ...extras];
}

const FALLBACK_STYLE: CategoryStyle = {
  textColor: "text-gray-600",
  bg: "bg-gray-50",
  border: "border-gray-200",
  dot: "bg-gray-500",
  gradient: "from-gray-600 to-gray-400",
  hoverText: "hover:text-gray-600",
};

export function getCategoryStyle(category: string): CategoryStyle {
  return getCategoryConfig(category)?.style ?? FALLBACK_STYLE;
}
