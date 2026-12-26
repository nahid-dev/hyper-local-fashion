"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Drawer from "@/components/ui/Drawer";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import { getStoreById } from "@/mock";

export default function CartDrawer() {
  const router = useRouter();
  const { items, isCartOpen, closeCart, updateQuantity, removeItem } =
    useCartStore();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Sum delivery fee once per unique store in the cart
  const uniqueStoreIds = Array.from(new Set(items.map((item) => item.storeId)));
  const deliveryFee = uniqueStoreIds.reduce((sum, storeId) => {
    const store = getStoreById(storeId);
    return sum + (store?.deliveryFee ?? 60);
  }, 0);

  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    closeCart();
    router.push("/checkout");
  };

  return (
    <Drawer
      open={isCartOpen}
      onClose={closeCart}
      title="Your Shopping Bag"
      subtitle={
        totalItems > 0
          ? `${totalItems} ${totalItems === 1 ? "item" : "items"} ready for checkout`
          : "No items added yet"
      }
      icon={<ShoppingBag className="w-5 h-5" />}
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-text-secondary">
                <span>Subtotal</span>
                <span className="font-medium text-text-primary">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-text-secondary">
                <span>
                  Delivery ({uniqueStoreIds.length}{" "}
                  {uniqueStoreIds.length === 1 ? "store" : "stores"})
                </span>
                <span className="font-medium text-text-primary">
                  ৳{deliveryFee.toLocaleString()}
                </span>
              </div>
              <div className="pt-2 border-t border-border flex items-center justify-between text-base font-extrabold text-text-primary">
                <span>Total</span>
                <span>৳{total.toLocaleString()}</span>
              </div>
            </div>

            <Button
              id="cart-drawer-checkout"
              type="button"
              onClick={handleCheckout}
              className="w-full h-11 gap-2 text-sm sm:text-base font-semibold"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-12">
          <div className="w-16 h-16 rounded bg-primary/10 border border-secondary/40 flex items-center justify-center mb-4">
            <ShoppingBag className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-base font-bold text-text-primary mb-1.5">
            Your bag is empty
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary max-w-xs mb-6">
            Add fashion items from nearby boutiques to see them here.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              closeCart();
              router.push("/products");
            }}
          >
            Browse Products
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((item) => {
            const store = getStoreById(item.storeId);
            const lineTotal = item.price * item.quantity;

            return (
              <li key={item.key} className="py-4 first:pt-0 last:pb-0">
                <div className="flex gap-3">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-20 rounded border border-border bg-background overflow-hidden shrink-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-bold text-text-primary hover:text-primary transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-text-secondary hover:text-destructive transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {store ? (
                      <p className="text-[11px] font-medium text-primary truncate mt-0.5">
                        {store.name}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-text-secondary">
                      {item.size ? (
                        <span className="bg-background border border-border px-1.5 py-0.5 rounded">
                          Size: {item.size}
                        </span>
                      ) : null}
                      {item.color ? (
                        <span className="bg-background border border-border px-1.5 py-0.5 rounded">
                          {item.color}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-border rounded bg-background">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                          className="p-1.5 text-text-secondary hover:text-text-primary cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.stock}
                          aria-label={`Increase ${item.name} quantity`}
                          className="p-1.5 text-text-secondary hover:text-text-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-extrabold text-text-primary">
                          ৳{lineTotal.toLocaleString()}
                        </p>
                        {item.quantity > 1 ? (
                          <p className="text-[11px] text-text-secondary">
                            ৳{item.price.toLocaleString()} each
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}
