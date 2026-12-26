import type { ReactNode } from "react";
import { ShoppingBag, SearchX, RotateCcw, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FeedbackLayoutProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

function ProductsFeedbackLayout({
  icon,
  title,
  description,
  action,
}: FeedbackLayoutProps) {
  return (
    <div className="border border-dashed border-border rounded bg-surface px-4 py-14 sm:py-20 text-center flex flex-col items-center justify-center">
      <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded bg-primary/10 border border-secondary/40 mb-5">
        {icon}
      </div>
      <h2 className="text-lg sm:text-2xl font-bold text-text-primary mb-2">
        {title}
      </h2>
      <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto leading-relaxed mb-6">
        {description}
      </p>
      {action}
    </div>
  );
}

interface EmptyCatalogProps {
  areaName: string;
  onChangeArea: () => void;
}

export function ProductsEmptyState({
  areaName,
  onChangeArea,
}: EmptyCatalogProps) {
  return (
    <ProductsFeedbackLayout
      icon={<ShoppingBag className="w-7 h-7 sm:w-9 sm:h-9 text-primary" />}
      title="No products available yet"
      description={`Local boutiques in ${areaName} haven't listed any fashion items yet. Check back soon or browse a nearby neighbourhood.`}
      action={
        <Button
          type="button"
          variant="outline"
          onClick={onChangeArea}
          className="gap-2 text-sm"
        >
          <MapPin className="w-4 h-4" />
          Change Delivery Area
        </Button>
      }
    />
  );
}

interface NoResultsProps {
  searchQuery: string;
  categoryLabel: string;
  onResetFilters: () => void;
}

export function ProductsNoResultsState({
  searchQuery,
  categoryLabel,
  onResetFilters,
}: NoResultsProps) {
  const trimmed = searchQuery.trim();
  const description = trimmed
    ? `We couldn't find any products matching "${trimmed}" in ${categoryLabel}. Try a different keyword or clear your filters.`
    : `There are currently no products in ${categoryLabel}. Try switching to another category.`;

  return (
    <ProductsFeedbackLayout
      icon={<SearchX className="w-7 h-7 sm:w-9 sm:h-9 text-primary" />}
      title="No matching products found"
      description={description}
      action={
        <Button
          type="button"
          onClick={onResetFilters}
          className="gap-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Filters
        </Button>
      }
    />
  );
}
