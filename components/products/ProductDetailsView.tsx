"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store as StoreIcon,
  Truck,
  Check,
} from "lucide-react";
import type { Category, Product, Store } from "@/types/catalog";
import { useLocationStore } from "@/store/locationStore";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import { getStoreById } from "@/mock";

interface ProductDetailsViewProps {
  product: Product;
  store?: Store;
  category?: Category;
  relatedProducts: Product[];
}

function useHasHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useLocationStore.persist.onFinishHydration(onStoreChange),
    () => useLocationStore.persist.hasHydrated(),
    () => false
  );
}

export default function ProductDetailsView({
  product,
  store,
  category,
  relatedProducts,
}: ProductDetailsViewProps) {
  const hasHydrated = useHasHydrated();
  const { selectedArea, openLocationModal } = useLocationStore();
  const addItem = useCartStore((state) => state.addItem);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const discountPercent = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  const savingsAmount = product.originalPrice
    ? product.originalPrice - product.price
    : 0;

  const activeImage = product.images[selectedImageIndex] ?? product.images[0];

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > product.stock) return product.stock;
      return next;
    });
    setAddedToBag(false);
  };

  const handleAddToBag = () => {
    if (!product.inStock || product.stock <= 0) return;
    addItem(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedToBag(true);
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-10">
        {/* Top navigation / Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-text-secondary min-w-0"
          >
            <Link
              href="/products"
              className="hover:text-primary transition-colors font-medium shrink-0"
            >
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-text-secondary/60" />
            <span className="capitalize shrink-0">
              {category?.name ?? product.categoryId}
            </span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-text-secondary/60" />
            <span className="text-text-primary font-semibold truncate">
              {product.name}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to catalog
          </Link>
        </div>

        {/* Product Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[4/3] sm:aspect-square bg-surface rounded border border-border overflow-hidden">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 bg-surface/95 text-text-primary text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded shadow-xs">
                {category?.name ?? product.categoryId}
              </span>
              {discountPercent ? (
                <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded">
                  -{discountPercent}%
                </span>
              ) : null}
            </div>

            {product.images.length > 1 ? (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative aspect-square rounded overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === index
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-5">
            {/* Store & Hyperlocal Delivery Card */}
            {store ? (
              <div className="bg-surface border border-border rounded p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="bg-primary text-primary-foreground p-2 rounded shrink-0">
                    <StoreIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm sm:text-base font-bold text-text-primary truncate">
                        {store.name}
                      </p>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          store.isOpen
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-background text-text-secondary"
                        }`}
                      >
                        {store.isOpen ? "Open now" : "Closed"}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {store.areaName}, {store.city} · ★ {store.rating.toFixed(1)} (
                      {store.reviewCount})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-text-secondary shrink-0 pl-9 sm:pl-0">
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    <Clock className="w-3.5 h-3.5" />
                    {store.estimatedDelivery}
                  </span>
                  <span className="text-border">|</span>
                  <span>Fee ৳{store.deliveryFee}</span>
                </div>
              </div>
            ) : null}

            {/* Title & Rating */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-primary bg-surface border border-border px-2.5 py-1 rounded">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded ${
                    product.inStock && product.stock > 0
                      ? "bg-secondary/20 text-primary-hover border border-secondary/50"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {product.inStock && product.stock > 0
                    ? `In Stock (${product.stock} left)`
                    : "Out of Stock"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-2.5 pb-4 border-b border-border">
              <span className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                ৳{product.price.toLocaleString()}
              </span>
              {product.originalPrice ? (
                <>
                  <span className="text-base text-text-secondary/70 line-through">
                    ৳{product.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    Save ৳{savingsAmount.toLocaleString()}
                  </span>
                </>
              ) : null}
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm font-semibold text-text-primary">
                    Size
                  </span>
                  <span className="text-xs text-text-secondary">
                    Selected: <strong className="text-text-primary">{selectedSize}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isActive = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setAddedToBag(false);
                        }}
                        className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          isActive
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-surface text-text-primary hover:border-primary"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Color Selector */}
            {product.colors.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm font-semibold text-text-primary">
                    Color
                  </span>
                  <span className="text-xs text-text-secondary">
                    Selected: <strong className="text-text-primary">{selectedColor}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isActive = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => {
                          setSelectedColor(color);
                          setAddedToBag(false);
                        }}
                        className={`px-3.5 py-2 rounded text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                          isActive
                            ? "border-primary bg-primary/10 text-primary-hover font-semibold"
                            : "border-border bg-surface text-text-primary hover:border-primary"
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Quantity & CTA Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Quantity stepper */}
                <div className="inline-flex items-center justify-between border border-border rounded bg-surface px-2 py-1.5 sm:w-32">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="p-1.5 rounded text-text-secondary hover:bg-background disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold text-text-primary px-2">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    aria-label="Increase quantity"
                    className="p-1.5 rounded text-text-secondary hover:bg-background disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Bag & Wishlist */}
                <div className="flex items-center gap-2.5 flex-1">
                  <Button
                    type="button"
                    onClick={handleAddToBag}
                    disabled={!product.inStock || product.stock <= 0}
                    className="flex-1 h-11 gap-2 text-sm sm:text-base"
                  >
                    {addedToBag ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Bag
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Add to Bag · ৳{(product.price * quantity).toLocaleString()}
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsWishlisted((prev) => !prev)}
                    aria-label={isWishlisted ? "Remove from saved" : "Save item"}
                    className={`h-11 px-3.5 ${
                      isWishlisted
                        ? "border-rose-300 bg-rose-50 text-rose-600 hover:border-rose-400"
                        : ""
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`}
                    />
                  </Button>
                </div>
              </div>

              {addedToBag ? (
                <p
                  role="status"
                  className="text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3.5 py-2.5 flex items-center gap-2"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    Added {quantity} × <strong>{product.name}</strong> ({selectedSize}
                    {selectedColor ? `, ${selectedColor}` : ""}) to your bag.
                  </span>
                </p>
              ) : null}
            </div>

            {/* Delivery & Location Context */}
            <div className="bg-surface border border-border rounded divide-y divide-border text-xs sm:text-sm">
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-text-primary min-w-0">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  {hasHydrated && selectedArea ? (
                    <span className="truncate">
                      Delivering to{" "}
                      <strong className="text-text-primary">
                        {selectedArea.name}, {selectedArea.city}
                      </strong>
                    </span>
                  ) : (
                    <span>Choose your area for local delivery estimates</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={openLocationModal}
                  className="text-xs font-semibold text-primary hover:text-primary-hover hover:underline shrink-0 cursor-pointer"
                >
                  {hasHydrated && selectedArea ? "Change" : "Select area"}
                </button>
              </div>

              <div className="p-3.5 flex items-center gap-2.5 text-text-secondary">
                <Truck className="w-4 h-4 text-primary shrink-0" />
                <span>
                  Same-day hyperlocal courier dispatch ({store?.estimatedDelivery ?? "30-45 mins"})
                </span>
              </div>

              <div className="p-3.5 flex items-center gap-2.5 text-text-secondary">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>Verified local boutique quality &amp; 48-hour easy exchange</span>
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-text-secondary bg-surface border border-border px-2.5 py-1 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 ? (
          <section className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-border">
            <div className="flex items-center justify-between gap-4 mb-5 sm:mb-7">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary">
                  More in {category?.name ?? product.categoryId}
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                  Similar local styles you might like
                </p>
              </div>
              <Link
                href="/products"
                className="text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover shrink-0"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  store={getStoreById(related.storeId)}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
