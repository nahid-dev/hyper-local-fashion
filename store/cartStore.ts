import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "@/types/catalog";
import type { CartItem } from "@/types/cart";

interface AddToCartOptions {
  size: string;
  color: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
}

interface CartActions {
  addItem: (product: Product, options: AddToCartOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

type CartStore = CartState & CartActions;

function buildCartItemKey(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,

      addItem: (product, { size, color, quantity }) => {
        if (!product.inStock || product.stock <= 0 || quantity <= 0) return;

        const key = buildCartItemKey(product.id, size, color);

        set((state) => {
          const existing = state.items.find((item) => item.key === key);

          if (existing) {
            const nextQuantity = Math.min(existing.quantity + quantity, product.stock);
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: nextQuantity, stock: product.stock }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0] ?? "",
            storeId: product.storeId,
            size,
            color,
            quantity: Math.min(quantity, product.stock),
            stock: product.stock,
          };

          return { items: [...state.items, newItem] };
        });
      },

      updateQuantity: (key, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((item) => item.key !== key) };
          }
          return {
            items: state.items.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(quantity, item.stock) }
                : item
            ),
          };
        }),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isCartOpen: true }),

      closeCart: () => set({ isCartOpen: false }),
    }),
    {
      name: "guest-cart.store",
      // sessionStorage persists within the current tab and clears when the tab is closed
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
