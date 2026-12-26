"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Package, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useSellerStore,
  type SellerOrderStatus,
} from "@/store/sellerStore";

function useSellerHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useSellerStore.persist.onFinishHydration(onStoreChange),
    () => useSellerStore.persist.hasHydrated(),
    () => false
  );
}

const STATUS_LABELS: Record<SellerOrderStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  packing: "Packing",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  rejected: "Rejected",
};

const STATUS_BADGES: Record<SellerOrderStatus, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  accepted: "bg-primary/10 text-primary border-secondary/50",
  packing: "bg-primary/10 text-primary border-secondary/50",
  out_for_delivery: "bg-primary/10 text-primary border-secondary/50",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function SellerOrdersPage() {
  const isHydrated = useSellerHydrated();
  const { orders, acceptOrder, rejectOrder, updateOrderStatus } =
    useSellerStore();
  const [filter, setFilter] = useState<"all" | SellerOrderStatus>("all");

  if (!isHydrated) {
    return (
      <div className="h-96 bg-surface border border-border rounded animate-pulse" />
    );
  }

  const visibleOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface border border-border rounded p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary/10 text-primary p-2 rounded">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
              Incoming &amp; Active Orders
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Accept or reject new orders and update fulfillment status.
            </p>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              "all",
              "pending",
              "accepted",
              "packing",
              "out_for_delivery",
              "delivered",
              "rejected",
            ] as const
          ).map((statusKey) => {
            const isActive = filter === statusKey;
            return (
              <button
                key={statusKey}
                type="button"
                onClick={() => setFilter(statusKey)}
                className={`shrink-0 px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-text-secondary border-border hover:border-primary"
                }`}
              >
                {statusKey === "all" ? "All" : STATUS_LABELS[statusKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {visibleOrders.length === 0 ? (
          <div className="bg-surface border border-border rounded p-8 text-center text-sm text-text-secondary">
            No orders match this status filter.
          </div>
        ) : (
          visibleOrders.map((order) => (
            <article
              key={order.id}
              className="bg-surface border border-border rounded p-4 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-extrabold text-text-primary">
                      {order.id}
                    </h2>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                        STATUS_BADGES[order.status]
                      }`}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {order.customerName} · {order.phone} · {order.address},{" "}
                    {order.area}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-base font-extrabold text-text-primary">
                    ৳{order.total.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    {order.paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : "Online Payment (Mock)"}
                  </p>
                </div>
              </div>

              {/* Items */}
              <ul className="space-y-1.5 text-sm">
                {order.items.map((item, idx) => (
                  <li
                    key={`${order.id}-${idx}`}
                    className="flex items-center justify-between text-text-primary"
                  >
                    <span>
                      {item.quantity}× <strong>{item.name}</strong>
                      {item.size ? ` · ${item.size}` : ""}
                      {item.color ? ` · ${item.color}` : ""}
                    </span>
                    <span className="font-semibold">
                      ৳{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3">
                {order.status === "pending" ? (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => acceptOrder(order.id)}
                      className="h-9 px-4 gap-1.5 text-xs"
                    >
                      <Check className="w-4 h-4" />
                      Accept Order
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => rejectOrder(order.id)}
                      className="h-9 px-4 gap-1.5 text-xs text-destructive border-destructive/30 hover:border-destructive"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </Button>
                  </div>
                ) : order.status === "rejected" ? (
                  <span className="text-xs text-destructive font-medium">
                    Order rejected
                  </span>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    <label
                      htmlFor={`status-${order.id}`}
                      className="text-xs font-semibold text-text-secondary"
                    >
                      Update Status:
                    </label>
                    <select
                      id={`status-${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as SellerOrderStatus
                        )
                      }
                      className="px-3 py-1.5 text-xs font-semibold rounded border border-border bg-background text-text-primary outline-none focus:border-primary"
                    >
                      <option value="accepted">Accepted</option>
                      <option value="packing">Packing</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                )}

                <span className="text-[11px] text-text-secondary">
                  Placed {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
