"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { slugify } from "@/utils/products";
import { useCatalog } from "@/hooks/useCatalog";
import noImageURL from "@/app/assets/images/noImg.png";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { getCategoryStyle } = useCatalog();
  const style = getCategoryStyle(product.category);
  const slug = slugify(product.itemname);
  const previewProps = product.itemprops.slice(0, 2);

  return (
    <Link
      href={`/product/${slug}`}
      className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
      aria-label={`View ${product.itemname} details`}
    >
      <article className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-xl group-hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
        <div className="relative h-48 overflow-hidden bg-gray-100 flex-shrink-0">
          <Image
            src={product.image || noImageURL}
            alt={product.itemname}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            sizes="(max-width: 768px) 224px, (max-width: 1024px) 33vw, 20vw"
          />

          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm ${style.textColor} shadow-sm border border-white/50`}
            >
              {product.category}
            </span>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-4 flex flex-col flex-1">
          <h3
            className={`font-semibold text-gray-900 text-sm mb-3 line-clamp-1 transition-colors duration-200 ${style.hoverText} group-hover:${style.hoverText}`}
          >
            {product.itemname}
          </h3>

          <div className="mt-auto space-y-1.5">
            {previewProps.map((prop) => (
              <div key={prop.label} className="flex items-center gap-2 text-xs">
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dot}`}
                  aria-hidden="true"
                />
                <span className="text-gray-500 font-medium flex-shrink-0">
                  {prop.label}:
                </span>
                <span className="text-gray-700 truncate">{prop.value}</span>
              </div>
            ))}
          </div>

          <div
            className={`mt-3 pt-3 border-t border-gray-100 flex items-center gap-1 text-xs font-medium ${style.textColor} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
          >
            View details
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}
