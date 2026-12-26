import Image from "next/image";
import Link from "next/link";
import { Star, Store as StoreIcon, Clock } from "lucide-react";
import type { Product, Store } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
  store?: Store;
}

export default function ProductCard({ product, store }: ProductCardProps) {
  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block min-w-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <article className="h-full bg-surface border border-border rounded overflow-hidden group-hover:border-primary/60 group-hover:shadow-md transition-all flex flex-col">
      {/* Image */}
      <div className="relative aspect-square sm:aspect-[4/3] bg-background overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-surface/95 text-text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-wide px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-xs">
          {product.categoryId}
        </span>
        {discountPercent ? (
          <span className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-primary text-primary-foreground text-[10px] sm:text-xs font-semibold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
            -{discountPercent}%
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1 min-w-0">
        {store ? (
          <div className="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-text-secondary mb-1 sm:mb-1.5 min-w-0">
            <span className="inline-flex items-center gap-1 min-w-0 font-medium text-primary">
              <StoreIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="truncate">{store.name}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 shrink-0">
              <Clock className="w-3 h-3" />
              {store.estimatedDelivery}
            </span>
          </div>
        ) : null}

        <h2 className="text-xs sm:text-base font-bold text-text-primary leading-snug mb-1.5 sm:mb-1 line-clamp-2 sm:line-clamp-1">
          {product.name}
        </h2>

        <p className="hidden sm:block text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
          {product.description}
        </p>

        <div className="mt-auto pt-2 sm:pt-3 border-t border-border flex items-center justify-between gap-1.5">
          <div className="flex items-baseline gap-1 sm:gap-2 min-w-0">
            <span className="text-sm sm:text-lg font-extrabold text-text-primary whitespace-nowrap">
              ৳{product.price.toLocaleString()}
            </span>
            {product.originalPrice ? (
              <span className="text-[10px] sm:text-xs text-text-secondary/70 line-through whitespace-nowrap">
                ৳{product.originalPrice.toLocaleString()}
              </span>
            ) : null}
          </div>

          <div className="inline-flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-medium text-text-secondary shrink-0">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="hidden sm:inline text-text-secondary/70">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center gap-1">
          {product.sizes.slice(0, 3).map((size) => (
            <span
              key={size}
              className="text-[10px] sm:text-[11px] font-medium text-text-secondary bg-background px-1.5 sm:px-2 py-0.5 rounded border border-border/60"
            >
              {size}
            </span>
          ))}
          {product.sizes.length > 3 ? (
            <span className="text-[10px] sm:text-[11px] text-text-secondary/70 px-0.5 sm:px-1 py-0.5">
              +{product.sizes.length - 3}
            </span>
          ) : null}
        </div>
      </div>
      </article>
    </Link>
  );
}
