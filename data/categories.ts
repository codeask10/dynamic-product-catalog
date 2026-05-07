import { CategoryConfig } from "@/types";

// Add a new entry here when a new category is introduced in products.ts.
// The nav, hero pills, section headers, and recommended sections all derive from this array.
export const categories: CategoryConfig[] = [
  {
    key: "Cars",
    title: "Cars",
    subtitle: "Premium automobiles from around the world",
    style: {
      textColor: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      dot: "bg-blue-500",
      gradient: "from-blue-600 to-blue-400",
      hoverText: "hover:text-blue-600",
    },
  },
  {
    key: "Bikes",
    title: "Bikes",
    subtitle: "High-performance motorcycles for every rider",
    style: {
      textColor: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-200",
      dot: "bg-orange-500",
      gradient: "from-orange-600 to-orange-400",
      hoverText: "hover:text-orange-600",
    },
  },
  {
    key: "Phones",
    title: "Phones",
    subtitle: "Cutting-edge smartphones for modern living",
    style: {
      textColor: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-200",
      dot: "bg-violet-500",
      gradient: "from-violet-600 to-violet-400",
      hoverText: "hover:text-violet-600",
    },
  },
  {
    key: "Computers",
    title: "Computers",
    subtitle: "Powerful computing for work and play",
    style: {
      textColor: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
      gradient: "from-emerald-600 to-emerald-400",
      hoverText: "hover:text-emerald-600",
    },
  },
];

export function getCategoryConfig(key: string): CategoryConfig | undefined {
  return categories.find((c) => c.key === key);
}
