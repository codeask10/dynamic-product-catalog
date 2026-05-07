import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, getCategoryStyle, slugify } from "@/utils/products";
import { getCategoryConfig } from "@/data/categories";
import { products } from "@/data/products";
import RecommendedProducts from "@/components/RecommendedProducts";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: slugify(product.itemname) }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not Found" };
  return {
    title: `${product.itemname} — CatalogX`,
    description: `Explore the ${product.itemname} in our ${product.category} catalog.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const style = getCategoryStyle(product.category);
  const config = getCategoryConfig(product.category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <nav
        className="flex items-center gap-1.5 text-sm text-gray-400 mb-8"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-gray-700 transition-colors font-medium">
          Home
        </Link>
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <Link href={`/#${product.category.toLowerCase()}`} className="hover:text-gray-700 transition-colors font-medium">
          {config?.title ?? product.category}
        </Link>
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-700 font-semibold truncate max-w-[200px]">
          {product.itemname}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-24 self-start">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 shadow-2xl border border-gray-200">
            <Image
              src={product.image}
              alt={product.itemname}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="mb-4">
            <span
              className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold ${style.bg} ${style.textColor} border ${style.border}`}
            >
              {config?.title ?? product.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            {product.itemname}
          </h1>

          <div
            className={`h-1 w-16 rounded-full bg-gradient-to-r ${style.gradient} mb-8`}
            aria-hidden="true"
          />

          <section aria-labelledby="specs-heading">
            <h2
              id="specs-heading"
              className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4"
            >
              Specifications
            </h2>

            <dl className="space-y-3">
              {product.itemprops.map((prop, idx) => (
                <div
                  key={prop.label}
                  className={`flex items-center justify-between gap-4 p-4 rounded-xl border ${style.border} ${style.bg} transition-all duration-200 hover:shadow-sm`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <dt className="text-sm font-medium text-gray-500">{prop.label}</dt>
                  <dd className={`text-sm font-bold ${style.textColor}`}>{prop.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-8 flex gap-3 flex-wrap">
            <button
              className={`px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r ${style.gradient} text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`}
            >
              Save to Wishlist
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-xl text-sm font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
            >
              Browse More
            </Link>
          </div>
        </div>
      </div>

      <RecommendedProducts category={product.category} excludeSlug={slug} />
    </div>
  );
}
