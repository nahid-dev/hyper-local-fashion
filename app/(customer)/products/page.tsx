"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MapPin, ArrowRight, Search, X } from "lucide-react";
import { useLocationStore } from "@/store/locationStore";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import ProductsPageSkeleton, {
  ProductGridSkeleton,
} from "@/components/products/ProductsSkeleton";
import {
  ProductsEmptyState,
  ProductsNoResultsState,
} from "@/components/products/ProductsFeedbackState";
import {
  categories,
  products,
  getStoreById,
  searchCatalogProducts,
} from "@/mock";
import type { CategoryId } from "@/types/catalog";

function useHasHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useLocationStore.persist.onFinishHydration(onStoreChange),
    () => useLocationStore.persist.hasHydrated(),
    () => false
  );
}

export default function ProductsPage() {
  const hasHydrated = useHasHydrated();
  const { selectedArea, openLocationModal } = useLocationStore();
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isGridLoading, setIsGridLoading] = useState(false);
  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const triggerBriefGridLoad = () => {
    if (loadingTimerRef.current) {
      clearTimeout(loadingTimerRef.current);
    }
    setIsGridLoading(true);
    loadingTimerRef.current = setTimeout(() => {
      setIsGridLoading(false);
    }, 220);
  };

  const handleCategoryChange = (nextCategory: "all" | CategoryId) => {
    if (nextCategory === selectedCategory) return;
    setSelectedCategory(nextCategory);
    triggerBriefGridLoad();
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    triggerBriefGridLoad();
  };

  if (!hasHydrated) {
    return <ProductsPageSkeleton />;
  }

  const visibleProducts = searchCatalogProducts(searchQuery, {
    categoryId: selectedCategory === "all" ? undefined : selectedCategory,
  });

  const activeCategoryLabel =
    selectedCategory === "all"
      ? "All categories"
      : (categories.find((c) => c.id === selectedCategory)?.name ?? selectedCategory);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background">
      {selectedArea ? (
        /* ── Area selected — show temporary mock products ── */
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
          {/* Location context banner */}
          <div className="bg-surface border border-border rounded px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="bg-primary text-primary-foreground p-2 sm:p-2.5 rounded shrink-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-primary mb-0.5">
                  Browsing products near
                </p>
                <p className="text-base sm:text-xl font-bold text-text-primary truncate">
                  📍 {selectedArea.name}
                  <span className="text-xs sm:text-sm font-medium text-text-secondary ml-2">
                    {selectedArea.city}
                  </span>
                </p>
              </div>
            </div>
            <button
              id="products-change-location"
              onClick={openLocationModal}
              className="text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors cursor-pointer group self-start sm:self-auto shrink-0"
            >
              Change area
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Section header, search & category filter */}
          <div className="flex flex-col gap-4 mb-6 sm:mb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-text-primary">
                  Local Fashion Catalog
                </h1>
                <p className="text-xs sm:text-sm text-text-secondary mt-1">
                  Showing {visibleProducts.length} available{" "}
                  {visibleProducts.length === 1 ? "item" : "items"} across Clothes, Shoes &amp; Bags
                </p>
              </div>

              {/* Product search */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
                <input
                  id="products-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search clothes, shoes, bags..."
                  autoComplete="off"
                  className="w-full pl-9 pr-9 py-2 sm:py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear product search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-text-secondary hover:text-text-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-surface text-text-primary border-border hover:border-primary"
                }`}
              >
                All ({products.length})
              </button>
              {categories.map((category) => {
                const count = products.filter((p) => p.categoryId === category.id).length;
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-surface text-text-primary border-border hover:border-primary"
                    }`}
                  >
                    {category.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content states: Loading -> Empty Catalog -> No Filter Results -> Product Grid */}
          {isGridLoading ? (
            <ProductGridSkeleton count={8} />
          ) : products.length === 0 ? (
            <ProductsEmptyState
              areaName={selectedArea.name}
              onChangeArea={openLocationModal}
            />
          ) : visibleProducts.length === 0 ? (
            <ProductsNoResultsState
              searchQuery={searchQuery}
              categoryLabel={activeCategoryLabel}
              onResetFilters={handleResetFilters}
            />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  store={getStoreById(product.storeId)}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ── No area selected — prompt to choose ── */
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded bg-primary/10 border border-secondary/40 mb-6 sm:mb-8">
            <MapPin className="w-9 h-9 sm:w-11 sm:h-11 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-3">
            Set your delivery area first
          </h1>
          <p className="text-sm sm:text-base text-text-secondary max-w-sm mx-auto leading-relaxed mb-6 sm:mb-8">
            Choose your neighbourhood to discover nearby boutiques and fashion
            products available for fast delivery.
          </p>
          <Button
            id="products-select-location"
            className="rounded px-8 py-3 gap-2"
            onClick={openLocationModal}
          >
            <MapPin className="w-4 h-4" />
            Choose My Area
          </Button>
        </div>
      )}
    </main>
  );
}
