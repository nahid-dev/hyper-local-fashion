import type { CategoryId, Product, Store } from "@/types/catalog";
import { areas } from "./areas";
import { categories } from "./categories";
import { stores } from "./stores";
import { products } from "./products";

export { areas, categories, stores, products };

export function getCategoryById(categoryId: CategoryId) {
  return categories.find((category) => category.id === categoryId);
}

export function getStoreById(storeId: string): Store | undefined {
  return stores.find((store) => store.id === storeId);
}

export function getStoresByArea(areaId: string): Store[] {
  return stores.filter((store) => store.areaId === areaId);
}

export function getStoresByCity(city: string): Store[] {
  const normalized = city.trim().toLowerCase();
  return stores.filter((store) => store.city.toLowerCase() === normalized);
}

export function getProductById(productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductBySlugOrId(slugOrId: string): Product | undefined {
  return products.find(
    (product) => product.slug === slugOrId || product.id === slugOrId
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.categoryId === product.categoryId
  );
  const sameStore = sameCategory.filter((item) => item.storeId === product.storeId);
  const others = sameCategory.filter((item) => item.storeId !== product.storeId);
  return [...sameStore, ...others].slice(0, limit);
}

export function getProductsByStore(storeId: string): Product[] {
  return products.filter((product) => product.storeId === storeId);
}

export function getProductsByArea(areaId: string): Product[] {
  const areaStoreIds = new Set(getStoresByArea(areaId).map((store) => store.id));
  return products.filter((product) => areaStoreIds.has(product.storeId));
}

export function getProductsByCategory(
  categoryId: CategoryId,
  areaId?: string
): Product[] {
  const base = areaId ? getProductsByArea(areaId) : products;
  return base.filter((product) => product.categoryId === categoryId);
}

export function searchCatalogProducts(
  query: string,
  options?: { areaId?: string; categoryId?: CategoryId; storeId?: string }
): Product[] {
  const normalized = query.trim().toLowerCase();
  let results = options?.areaId ? getProductsByArea(options.areaId) : products;

  if (options?.categoryId) {
    results = results.filter(
      (product) => product.categoryId === options.categoryId
    );
  }

  if (options?.storeId) {
    results = results.filter((product) => product.storeId === options.storeId);
  }

  if (!normalized) {
    return results;
  }

  return results.filter(
    (product) =>
      product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      product.tags.some((tag) => tag.toLowerCase().includes(normalized))
  );
}
