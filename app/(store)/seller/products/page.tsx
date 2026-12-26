"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Minus, Pencil, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/mock";
import { useSellerStore, type ProductFormInput } from "@/store/sellerStore";
import type { CategoryId, Product } from "@/types/catalog";

function useSellerHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useSellerStore.persist.onFinishHydration(onStoreChange),
    () => useSellerStore.persist.hasHydrated(),
    () => false
  );
}

const IMAGE_PRESETS = [
  { label: "Women's Fashion", value: "/images/hlf-womens.jpg" },
  { label: "Men's Fashion", value: "/images/hlf-mens.jpg" },
  { label: "Kids' Fashion", value: "/images/hlf-kids.jpg" },
  { label: "Boutique Hero", value: "/images/hlf-hero.jpg" },
];

export default function SellerProductsPage() {
  const isHydrated = useSellerHydrated();
  const { products, createProduct, updateProduct, updateProductStock } =
    useSellerStore();

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState<CategoryId>("clothes");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [stock, setStock] = useState("10");
  const [sizesInput, setSizesInput] = useState("S, M, L, XL");
  const [colorsInput, setColorsInput] = useState("Ivory, Navy");
  const [image, setImage] = useState("/images/hlf-womens.jpg");
  const [formError, setFormError] = useState<string | null>(null);

  if (!isHydrated) {
    return (
      <div className="h-96 bg-surface border border-border rounded animate-pulse" />
    );
  }

  const openCreateForm = () => {
    setEditingId(null);
    setName("");
    setCategoryId("clothes");
    setDescription("");
    setPrice("");
    setOriginalPrice("");
    setStock("10");
    setSizesInput("S, M, L, XL");
    setColorsInput("Ivory, Navy");
    setImage("/images/hlf-womens.jpg");
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setCategoryId(product.categoryId);
    setDescription(product.description);
    setPrice(String(product.price));
    setOriginalPrice(
      product.originalPrice ? String(product.originalPrice) : ""
    );
    setStock(String(product.stock));
    setSizesInput(product.sizes.join(", "));
    setColorsInput(product.colors.join(", "));
    setImage(product.images[0] ?? "/images/hlf-womens.jpg");
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsedPrice = Number(price);
    const parsedOriginal = originalPrice ? Number(originalPrice) : undefined;
    const parsedStock = Number(stock);

    if (name.trim().length < 2) {
      setFormError("Product name is required.");
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setFormError("Enter a valid selling price.");
      return;
    }
    if (Number.isNaN(parsedStock) || parsedStock < 0) {
      setFormError("Enter a valid stock quantity (0 or more).");
      return;
    }

    const sizes = sizesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const colors = colorsInput
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const payload: ProductFormInput = {
      name,
      categoryId,
      description:
        description.trim() || "Locally curated fashion item from our boutique.",
      price: parsedPrice,
      originalPrice: parsedOriginal,
      stock: parsedStock,
      sizes: sizes.length > 0 ? sizes : ["One Size"],
      colors: colors.length > 0 ? colors : ["Default"],
      image,
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      createProduct(payload);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface border border-border rounded p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
            Products &amp; Inventory
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
            Create or edit products, update stock levels, and manage size/color
            variants.
          </p>
        </div>
        <Button type="button" onClick={openCreateForm} className="gap-1.5 h-10">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {/* Create / Edit Form */}
      {isFormOpen ? (
        <section className="bg-surface border border-primary/40 rounded p-5 sm:p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h2 className="text-base sm:text-lg font-bold text-text-primary">
              {editingId ? "Edit Product" : "Add New Product"}
            </h2>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="p-1 text-text-secondary hover:text-text-primary cursor-pointer"
              aria-label="Close product form"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSaveProduct} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Handloom Cotton Kurti"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value as CategoryId)}
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Selling Price (৳) *
                </label>
                <input
                  type="number"
                  min={1}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="1450"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Original Price (৳, optional)
                </label>
                <input
                  type="number"
                  min={0}
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="1750"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Size Variants (comma-separated)
                </label>
                <input
                  type="text"
                  value={sizesInput}
                  onChange={(e) => setSizesInput(e.target.value)}
                  placeholder="S, M, L, XL"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Color Variants (comma-separated)
                </label>
                <input
                  type="text"
                  value={colorsInput}
                  onChange={(e) => setColorsInput(e.target.value)}
                  placeholder="Ivory, Navy, Olive"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Product Image
                </label>
                <select
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.value} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Fabric, fit, and care details"
                  className="w-full px-3 py-2 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
                />
              </div>
            </div>

            {formError ? (
              <p className="text-xs text-destructive">{formError}</p>
            ) : null}

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsFormOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {editingId ? "Save Changes" : "Create Product"}
              </Button>
            </div>
          </form>
        </section>
      ) : null}

      {/* Product List */}
      <section className="bg-surface border border-border rounded p-4 sm:p-6 space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your products..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded border border-border bg-background text-text-primary outline-none focus:border-primary"
          />
        </div>

        <div className="divide-y divide-border">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="relative w-16 h-16 rounded border border-border bg-background overflow-hidden shrink-0">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-text-primary truncate">
                      {product.name}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-background border border-border text-text-secondary">
                      {product.categoryId}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">
                    <strong className="text-text-primary">
                      ৳{product.price.toLocaleString()}
                    </strong>
                    {product.originalPrice ? (
                      <span className="line-through ml-1.5">
                        ৳{product.originalPrice.toLocaleString()}
                      </span>
                    ) : null}
                    {" · "}Sizes: {product.sizes.join(", ")}
                    {" · "}Colors: {product.colors.join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                {/* Inline Stock Controls */}
                <div className="inline-flex items-center border border-border rounded bg-background">
                  <button
                    type="button"
                    onClick={() =>
                      updateProductStock(product.id, product.stock - 1)
                    }
                    disabled={product.stock <= 0}
                    aria-label={`Decrease stock for ${product.name}`}
                    className="p-1.5 text-text-secondary hover:text-text-primary disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2.5 text-xs font-bold text-text-primary whitespace-nowrap">
                    Stock: {product.stock}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateProductStock(product.id, product.stock + 1)
                    }
                    aria-label={`Increase stock for ${product.name}`}
                    className="p-1.5 text-text-secondary hover:text-text-primary cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => openEditForm(product)}
                  className="h-8 px-3 gap-1 text-xs"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
