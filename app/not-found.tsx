import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl mb-6" aria-hidden="true">
        🔍
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">
        Product Not Found
      </h1>
      <p className="text-gray-500 max-w-sm mb-8">
        The product you&apos;re looking for doesn&apos;t exist or may have been
        removed from our catalog.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-700 transition-all hover:scale-105"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Catalog
      </Link>
    </div>
  );
}
