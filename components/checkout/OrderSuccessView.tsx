"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, FlaskConical, PackageCheck, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderStore } from "@/store/orderStore";

function useOrderHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useOrderStore.persist.onFinishHydration(onStoreChange),
    () => useOrderStore.persist.hasHydrated(),
    () => false
  );
}

export default function OrderSuccessView() {
  const hasHydrated = useOrderHydrated();
  const lastOrder = useOrderStore((state) => state.lastOrder);

  if (!hasHydrated) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background py-10 px-4">
        <div className="max-w-2xl mx-auto h-96 bg-surface border border-border rounded animate-pulse" />
      </main>
    );
  }

  if (!lastOrder) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-surface border border-border rounded p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded bg-primary/10 text-primary mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-extrabold text-text-primary mb-2">
            No recent order found
          </h1>
          <p className="text-sm text-text-secondary mb-6">
            Place an order from your bag to view your order confirmation details.
          </p>
          <Button href="/products" className="w-full sm:w-auto">
            Browse Products
          </Button>
        </div>
      </main>
    );
  }

  const totalUnits = lastOrder.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background py-8 sm:py-14 px-3 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-surface border border-border rounded p-5 sm:p-8 shadow-sm">
        {/* Prototype banner */}
        <div className="rounded border border-secondary/60 bg-primary/5 px-3.5 py-2 text-xs text-text-secondary flex items-center gap-2 mb-6">
          <FlaskConical className="w-4 h-4 text-primary shrink-0" />
          <span>
            <strong className="text-primary">Prototype Order:</strong> Simulated
            order confirmation with mock order ID — no real payment or dispatch
            occurred.
          </span>
        </div>

        <div className="flex flex-col items-center text-center pb-6 border-b border-border">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-1">
            <PackageCheck className="w-4 h-4" />
            Order Placed Successfully
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            Thank you, {lastOrder.customerName}!
          </h1>
          <p className="text-sm text-text-secondary mt-2">
            Mock Order ID:{" "}
            <strong className="text-text-primary">{lastOrder.orderId}</strong> ·
            Estimated delivery in 1–2 hours
          </p>
        </div>

        <div className="py-5 border-b border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-1">
              Delivering To
            </p>
            <p className="font-semibold text-text-primary">
              {lastOrder.customerName}
            </p>
            <p className="text-text-secondary">{lastOrder.phone}</p>
            <p className="text-text-secondary mt-0.5">
              {lastOrder.address}, {lastOrder.areaLabel}
            </p>
            {lastOrder.notes ? (
              <p className="text-xs text-text-secondary mt-1">
                Note: {lastOrder.notes}
              </p>
            ) : null}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-1">
              Payment Method
            </p>
            <p className="font-semibold text-text-primary">
              {lastOrder.paymentMethod === "cod"
                ? "Cash on Delivery"
                : "Online Payment (Mock / Demo)"}
            </p>
            <p className="text-text-secondary mt-0.5">
              {lastOrder.paymentMethod === "cod"
                ? `Payable upon arrival: ৳${lastOrder.grandTotal.toLocaleString()}`
                : `Simulated payment complete: ৳${lastOrder.grandTotal.toLocaleString()}`}
            </p>
          </div>
        </div>

        <div className="py-5 border-b border-border space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Items Ordered ({totalUnits})
          </p>
          {lastOrder.items.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-semibold text-text-primary truncate">
                  {item.name}
                </p>
                <p className="text-xs text-text-secondary">
                  Qty {item.quantity} × ৳{item.price.toLocaleString()}
                  {item.size ? ` · ${item.size}` : ""}
                  {item.color ? ` · ${item.color}` : ""}
                </p>
              </div>
              <span className="font-bold text-text-primary shrink-0">
                ৳{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-5 space-y-1.5 text-sm">
          <div className="flex justify-between text-text-secondary">
            <span>Items Price</span>
            <span>৳{lastOrder.originalSubtotal.toLocaleString()}</span>
          </div>
          {lastOrder.discountTotal > 0 ? (
            <div className="flex justify-between text-emerald-700">
              <span>Product Discounts</span>
              <span>-৳{lastOrder.discountTotal.toLocaleString()}</span>
            </div>
          ) : null}
          <div className="flex justify-between text-text-secondary">
            <span>Subtotal</span>
            <span>৳{lastOrder.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-text-secondary">
            <span>Delivery Fee</span>
            <span>৳{lastOrder.deliveryFee.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-base font-extrabold text-text-primary pt-2 border-t border-border">
            <span>Grand Total</span>
            <span>৳{lastOrder.grandTotal.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button href="/products" className="flex-1 h-11">
            Continue Shopping
          </Button>
          <Button href="/" variant="outline" className="flex-1 h-11">
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}
