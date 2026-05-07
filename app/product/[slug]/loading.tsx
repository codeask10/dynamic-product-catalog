export default function ProductLoading() {
  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse"
      aria-label="Loading product"
      aria-busy="true"
    >
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-8">
        {[60, 16, 80, 16, 140].map((w, i) => (
          <div
            key={i}
            className={`h-4 bg-gray-200 rounded-full`}
            style={{ width: w }}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image skeleton */}
        <div className="aspect-[4/3] rounded-3xl bg-gray-200" />

        {/* Details skeleton */}
        <div className="space-y-5">
          <div className="h-8 bg-gray-200 rounded-full w-28" />
          <div className="h-12 bg-gray-200 rounded-xl w-4/5" />
          <div className="h-1 bg-gray-200 rounded-full w-16" />

          <div className="space-y-3 pt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 bg-gray-200 rounded-xl" />
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <div className="h-12 bg-gray-200 rounded-xl w-36" />
            <div className="h-12 bg-gray-200 rounded-xl w-28" />
          </div>
        </div>
      </div>

      {/* Recommended skeleton */}
      <div className="mt-16 pt-12 border-t border-gray-200">
        <div className="h-7 bg-gray-200 rounded-full w-48 mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden">
              <div className="h-40 bg-gray-200" />
              <div className="p-4 space-y-2 bg-white">
                <div className="h-4 bg-gray-200 rounded-full w-3/4" />
                <div className="h-3 bg-gray-200 rounded-full w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
