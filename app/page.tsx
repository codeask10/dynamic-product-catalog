import { products } from "@/data/products";
import { categories } from "@/data/categories";
import CatalogView from "@/components/CatalogView";

export default function HomePage() {
  const totalProducts = products.length;
  const totalCategories = categories.length;

  return (
    <>
      <section
        className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white"
        aria-label="Hero"
      >
        <div
          className="pointer-events-none absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-20 w-[400px] h-[400px] rounded-full bg-violet-600/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium text-gray-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {totalProducts} curated products across {totalCategories}{" "}
            {totalCategories === 1 ? "category" : "categories"}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Discover Your Next
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
              Favorite
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore our curated catalog of premium products — from road to
            desktop, all in one place.
          </p>

          <nav className="flex flex-wrap justify-center gap-3" aria-label="Jump to category">
            {categories.map((cat) => (
              <a
                key={cat.key}
                href={`#${cat.key.toLowerCase()}`}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-full text-sm font-medium text-white transition-all duration-200 hover:scale-105 hover:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {cat.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <CatalogView />
    </>
  );
}
