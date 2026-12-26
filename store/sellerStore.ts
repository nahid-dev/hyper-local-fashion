import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CategoryId, Product, Store } from "@/types/catalog";
import { products as mockProducts, stores as mockStores } from "@/mock";

export type SellerOrderStatus =
  | "pending"
  | "accepted"
  | "packing"
  | "out_for_delivery"
  | "delivered"
  | "rejected";

export interface SellerOrderItem {
  productId: string;
  name: string;
  size?: string;
  color?: string;
  quantity: number;
  price: number;
}

export interface SellerOrder {
  id: string;
  customerName: string;
  phone: string;
  area: string;
  address: string;
  paymentMethod: "cod" | "online-mock";
  status: SellerOrderStatus;
  items: SellerOrderItem[];
  total: number;
  createdAt: string;
}

export interface ProductFormInput {
  name: string;
  categoryId: CategoryId;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  sizes: string[];
  colors: string[];
  image: string;
}

interface SellerState {
  onboardingCompleted: boolean;
  storeProfile: Store;
  products: Product[];
  orders: SellerOrder[];
}

interface SellerActions {
  completeOnboarding: (profilePatch: Partial<Store>) => void;
  updateStoreProfile: (profilePatch: Partial<Store>) => void;
  createProduct: (input: ProductFormInput) => void;
  updateProduct: (productId: string, input: ProductFormInput) => void;
  updateProductStock: (productId: string, stock: number) => void;
  acceptOrder: (orderId: string) => void;
  rejectOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: SellerOrderStatus) => void;
}

type SellerStore = SellerState & SellerActions;

const DEFAULT_STORE: Store = mockStores[0];

const DEFAULT_SELLER_PRODUCTS: Product[] = mockProducts.filter(
  (p) => p.storeId === DEFAULT_STORE.id
);

const INITIAL_SELLER_ORDERS: SellerOrder[] = [
  {
    id: "HLF-849201",
    customerName: "Nusrat Jahan",
    phone: "01712345678",
    area: "Dhanmondi, Dhaka",
    address: "House 14, Road 9/A, Dhanmondi",
    paymentMethod: "cod",
    status: "pending",
    items: [
      {
        productId: DEFAULT_SELLER_PRODUCTS[0]?.id ?? "prod-1",
        name: DEFAULT_SELLER_PRODUCTS[0]?.name ?? "Handloom Cotton Kurti",
        size: "M",
        color: "Ivory",
        quantity: 1,
        price: DEFAULT_SELLER_PRODUCTS[0]?.price ?? 1450,
      },
    ],
    total: (DEFAULT_SELLER_PRODUCTS[0]?.price ?? 1450) + DEFAULT_STORE.deliveryFee,
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: "HLF-849188",
    customerName: "Tanvir Hasan",
    phone: "01819876543",
    area: "Dhanmondi, Dhaka",
    address: "Flat 4B, 22 Satmasjid Road",
    paymentMethod: "online-mock",
    status: "packing",
    items: [
      {
        productId: DEFAULT_SELLER_PRODUCTS[1]?.id ?? "prod-2",
        name: DEFAULT_SELLER_PRODUCTS[1]?.name ?? "Tailored Linen Panjabi",
        size: "L",
        color: "Navy",
        quantity: 2,
        price: DEFAULT_SELLER_PRODUCTS[1]?.price ?? 1850,
      },
    ],
    total:
      (DEFAULT_SELLER_PRODUCTS[1]?.price ?? 1850) * 2 +
      DEFAULT_STORE.deliveryFee,
    createdAt: new Date(Date.now() - 48 * 60 * 1000).toISOString(),
  },
  {
    id: "HLF-849104",
    customerName: "Farhana Kabir",
    phone: "01911223344",
    area: "Mohammadpur, Dhaka",
    address: "Block C, Tajmahal Road",
    paymentMethod: "cod",
    status: "delivered",
    items: [
      {
        productId: DEFAULT_SELLER_PRODUCTS[0]?.id ?? "prod-1",
        name: DEFAULT_SELLER_PRODUCTS[0]?.name ?? "Handloom Cotton Kurti",
        size: "S",
        color: "Teal",
        quantity: 1,
        price: DEFAULT_SELLER_PRODUCTS[0]?.price ?? 1450,
      },
    ],
    total: (DEFAULT_SELLER_PRODUCTS[0]?.price ?? 1450) + DEFAULT_STORE.deliveryFee,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const useSellerStore = create<SellerStore>()(
  persist(
    (set, get) => ({
      onboardingCompleted: false,
      storeProfile: DEFAULT_STORE,
      products: DEFAULT_SELLER_PRODUCTS,
      orders: INITIAL_SELLER_ORDERS,

      completeOnboarding: (profilePatch) =>
        set((state) => ({
          onboardingCompleted: true,
          storeProfile: {
            ...state.storeProfile,
            ...profilePatch,
          },
        })),

      updateStoreProfile: (profilePatch) =>
        set((state) => ({
          storeProfile: {
            ...state.storeProfile,
            ...profilePatch,
          },
        })),

      createProduct: (input) => {
        const storeId = get().storeProfile.id;
        const id = `prod-seller-${Date.now()}`;
        const newProduct: Product = {
          id,
          storeId,
          categoryId: input.categoryId,
          name: input.name.trim(),
          slug: `${slugify(input.name)}-${Date.now().toString().slice(-4)}`,
          description: input.description.trim(),
          price: input.price,
          originalPrice:
            input.originalPrice && input.originalPrice > input.price
              ? input.originalPrice
              : undefined,
          currency: "BDT",
          images: [input.image || "/images/hlf-womens.jpg"],
          sizes: input.sizes,
          colors: input.colors,
          stock: Math.max(0, input.stock),
          inStock: input.stock > 0,
          rating: 5.0,
          reviewCount: 0,
          tags: [input.categoryId, "new-arrival"],
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
      },

      updateProduct: (productId, input) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  name: input.name.trim(),
                  categoryId: input.categoryId,
                  description: input.description.trim(),
                  price: input.price,
                  originalPrice:
                    input.originalPrice && input.originalPrice > input.price
                      ? input.originalPrice
                      : undefined,
                  stock: Math.max(0, input.stock),
                  inStock: input.stock > 0,
                  sizes: input.sizes,
                  colors: input.colors,
                  images: input.image ? [input.image, ...p.images.slice(1)] : p.images,
                }
              : p
          ),
        })),

      updateProductStock: (productId, stock) =>
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id !== productId) return p;
            const nextStock = Math.max(0, stock);
            return {
              ...p,
              stock: nextStock,
              inStock: nextStock > 0,
            };
          }),
        })),

      acceptOrder: (orderId) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId && o.status === "pending"
              ? { ...o, status: "accepted" }
              : o
          ),
        })),

      rejectOrder: (orderId) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId && o.status === "pending"
              ? { ...o, status: "rejected" }
              : o
          ),
        })),

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        })),
    }),
    {
      name: "seller-portal.store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
