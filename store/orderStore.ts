import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/types/cart";

export interface MockOrder {
  orderId: string;
  customerName: string;
  phone: string;
  areaLabel: string;
  address: string;
  notes?: string;
  paymentMethod: "cod" | "online-mock";
  items: CartItem[];
  originalSubtotal: number;
  discountTotal: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  createdAt: string;
}

interface OrderState {
  lastOrder: MockOrder | null;
  orders: MockOrder[];
}

interface OrderActions {
  setLastOrder: (order: MockOrder) => void;
  findOrder: (orderId: string, phone: string) => MockOrder | null;
  clearLastOrder: () => void;
}

type OrderStore = OrderState & OrderActions;

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("880")) {
    return digits.slice(3);
  }
  if (digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      lastOrder: null,
      orders: [],

      setLastOrder: (order) =>
        set((state) => ({
          lastOrder: order,
          orders: [
            order,
            ...state.orders.filter((o) => o.orderId !== order.orderId),
          ],
        })),

      findOrder: (orderId, phone) => {
        const targetId = orderId.trim().toUpperCase();
        const targetPhone = normalizePhone(phone);
        if (!targetId || !targetPhone) return null;

        const { orders, lastOrder } = get();
        const pool =
          orders.length > 0 ? orders : lastOrder ? [lastOrder] : [];

        return (
          pool.find(
            (o) =>
              o.orderId.toUpperCase() === targetId &&
              normalizePhone(o.phone) === targetPhone
          ) ?? null
        );
      },

      clearLastOrder: () => set({ lastOrder: null }),
    }),
    {
      name: "mock-order.store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
