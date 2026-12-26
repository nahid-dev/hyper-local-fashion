import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="min-w-0 bg-surface border border-border rounded overflow-hidden flex flex-col">
      {/* Image placeholder */}
      <Skeleton className="aspect-square sm:aspect-[4/3] w-full rounded-none" />

      {/* Body placeholder */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
          <Skeleton className="h-3 w-20 sm:w-28" />
          <Skeleton className="hidden sm:block h-3 w-14" />
        </div>

        <Skeleton className="h-3.5 sm:h-4 w-5/6 mb-1.5" />
        <Skeleton className="h-3.5 w-2/3 sm:hidden mb-2" />

        <div className="hidden sm:block space-y-1.5 mb-3">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        <div className="mt-auto pt-2 sm:pt-3 border-t border-border flex items-center justify-between gap-2">
          <Skeleton className="h-4 sm:h-5 w-14 sm:w-20" />
          <Skeleton className="h-3.5 w-10 sm:w-14" />
        </div>

        <div className="mt-2 sm:mt-2.5 flex items-center gap-1">
          <Skeleton className="h-4 w-7" />
          <Skeleton className="h-4 w-7" />
          <Skeleton className="h-4 w-7" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading products"
      className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default function ProductsPageSkeleton() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
        {/* Location banner skeleton */}
        <div className="bg-surface border border-border rounded px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div className="flex items-center gap-3">
            <Skeleton className="w-10 h-10 rounded shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-3 w-28 sm:w-36" />
              <Skeleton className="h-5 w-40 sm:w-52" />
            </div>
          </div>
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Header, search & filter pills skeleton */}
        <div className="flex flex-col gap-4 mb-6 sm:mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-7 sm:h-8 w-52 sm:w-64" />
              <Skeleton className="h-4 w-64 sm:w-80" />
            </div>
            <Skeleton className="h-10 w-full md:w-72" />
          </div>

          <div className="flex items-center gap-2 overflow-hidden">
            <Skeleton className="h-8 sm:h-9 w-20 shrink-0" />
            <Skeleton className="h-8 sm:h-9 w-24 shrink-0" />
            <Skeleton className="h-8 sm:h-9 w-22 shrink-0" />
            <Skeleton className="h-8 sm:h-9 w-20 shrink-0" />
          </div>
        </div>

        {/* Product cards skeleton */}
        <ProductGridSkeleton count={8} />
      </div>
    </main>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2 mb-6">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-36" />
        </div>

        {/* Main 2-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <div className="lg:col-span-6">
            <Skeleton className="aspect-[4/3] sm:aspect-square w-full rounded" />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <Skeleton className="h-16 w-full rounded" />
            <div className="space-y-2">
              <Skeleton className="h-7 sm:h-9 w-3/4" />
              <Skeleton className="h-4 w-40" />
            </div>
            <Skeleton className="h-8 w-36" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <div className="flex gap-2">
                <Skeleton className="h-9 w-12" />
                <Skeleton className="h-9 w-12" />
                <Skeleton className="h-9 w-12" />
                <Skeleton className="h-9 w-12" />
              </div>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <div className="flex gap-2">
                <Skeleton className="h-9 w-20" />
                <Skeleton className="h-9 w-20" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-11 flex-1" />
              <Skeleton className="h-11 w-12" />
            </div>
          </div>
        </div>

        {/* Related products skeleton */}
        <div className="mt-14 space-y-6">
          <Skeleton className="h-7 w-48" />
          <ProductGridSkeleton count={4} />
        </div>
      </div>
    </main>
  );
}
