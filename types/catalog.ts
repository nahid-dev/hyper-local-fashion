export type CategoryId = "clothes" | "shoes" | "bags";

export interface Category {
  id: CategoryId;
  name: string;
  slug: CategoryId;
  description: string;
  image: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  areaId: string;
  areaName: string;
  city: string;
  address: string;
  rating: number;
  reviewCount: number;
  estimatedDelivery: string;
  deliveryFee: number;
  isOpen: boolean;
  categories: CategoryId[];
  coverImage: string;
}

export interface Product {
  id: string;
  storeId: string;
  categoryId: CategoryId;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: "BDT";
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  isFeatured?: boolean;
}
