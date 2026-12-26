"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  DollarSign,
  Package,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSellerStore } from "@/store/sellerStore";

function useSellerHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useSellerStore.persist.onFinishHydration(onStoreChange),
    () => useSellerStore.persist.hasHydrated(),
    () => false
  );
}

export default function SellerDashboardPage() {
  const isHydrated = useSellerHydrated();
  const {
    onboardingCompleted,
    storeProfile,
    products,
    orders,
    acceptOrder,
    rejectOrder,
  } = useSellerStore();

  if (!isHydrated) {
    return (
      <div className="space-y-4">
        <div className="h-24 bg-surface border border-border rounded animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 bg-surface border border-border rounded animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const lowStockCount = products.filter((p) => p.stock <= 5).length;
  const totalRevenue = orders
    .filter((o) => o.status !== "rejected")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface border border-border rounded p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
            {storeProfile.name} Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Overview of your boutique inventory, incoming orders, and local
            delivery settings.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href="/seller/products" size="sm" className="h-9 px-3.5">
            Manage Products
          </Button>
          <Button
            href="/seller/settings"
            variant="outline"
            size="sm"
            className="h-9 px-3.5"
          >
            Store Settings
          </Button>
        </div>
      </div>

      {/* Onboarding CTA if not yet completed */}
      {!onboardingCompleted ? (
        <div className="rounded border border-secondary/60 bg-primary/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="bg-primary text-primary-foreground p-2 rounded shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-text-primary">
                Complete your seller onboarding
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                Confirm your boutique name, service area, categories, and
                delivery fee in 3 quick steps.
              </p>
            </div>
          </div>
          <Button
            href="/seller/onboarding"
            size="sm"
            className="h-9 px-4 gap-1.5 shrink-0"
          >
            Start Onboarding
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      ) : null}

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded p-4">
          <div className="flex items-center justify-between text-text-secondary mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide">
              Products
            </span>
            <ShoppingBag className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-extrabold text-text-primary">
            {products.length}
          </p>
          <p className="text-xs text-text-secondary mt-1">
            In your catalog
          </p>
        </div>

        <div className="bg-surface border border-border rounded p-4">
          <div className="flex items-center justify-between text-text-secondary mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide">
              Low Stock
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-text-primary">
            {lowStockCount}
          </p>
          <p className="text-xs text-text-secondary mt-1">
            5 or fewer units left
          </p>
        </div>

        <div className="bg-surface border border-border rounded p-4">
          <div className="flex items-center justify-between text-text-secondary mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide">
              Pending Orders
            </span>
            <Package className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-extrabold text-text-primary">
            {pendingOrders.length}
          </p>
          <p className="text-xs text-text-secondary mt-1">
            Awaiting acceptance
          </p>
        </div>

        <div className="bg-surface border border-border rounded p-4">
          <div className="flex items-center justify-between text-text-secondary mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide">
              Order Volume
            </span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-text-primary">
            ৳{totalRevenue.toLocaleString()}
          </p>
          <p className="text-xs text-text-secondary mt-1">
            Across {orders.filter((o) => o.status !== "rejected").length} active
            orders
          </p>
        </div>
      </div>

      {/* Incoming Pending Orders */}
      <section className="bg-surface border border-border rounded p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-border mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-text-primary">
              Incoming Orders
            </h2>
            <p className="text-xs text-text-secondary">
              Accept or reject new customer orders
            </p>
          </div>
          <Link
            href="/seller/orders"
            className="text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover flex items-center gap-1"
          >
            View all orders
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {pendingOrders.length === 0 ? (
          <p className="text-sm text-text-secondary py-6 text-center">
            No pending orders right now. View all orders in the Orders tab.
          </p>
        ) : (
          <div className="space-y-3">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                className="border border-border rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-background/50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-extrabold text-text-primary">
                      {order.id}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      Pending
                    </span>
                    <span className="text-xs text-text-secondary">
                      · {order.customerName} ({order.area})
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1 truncate">
                    {order.items
                      .map((i) => `${i.quantity}× ${i.name}`)
                      .join(", ")}{" "}
                    — <strong className="text-text-primary">৳{order.total.toLocaleString()}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => acceptOrder(order.id)}
                    className="h-8 px-3 gap-1 text-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Accept
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => rejectOrder(order.id)}
                    className="h-8 px-3 gap-1 text-xs text-destructive border-destructive/30 hover:border-destructive"
                  >
                    <X className="w-3.5 h-3.5" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
