"use client";

import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  Hash,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  Search,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderStore, type MockOrder } from "@/store/orderStore";

const trackOrderSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(4, "Enter your Order ID (e.g. HLF-123456)"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number"),
});

type TrackOrderValues = z.infer<typeof trackOrderSchema>;

function useOrderHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useOrderStore.persist.onFinishHydration(onStoreChange),
    () => useOrderStore.persist.hasHydrated(),
    () => false
  );
}

export default function TrackOrderView() {
  const hasHydrated = useOrderHydrated();
  const findOrder = useOrderStore((state) => state.findOrder);

  const [matchedOrder, setMatchedOrder] = useState<MockOrder | null>(null);
  const [notFoundMessage, setNotFoundMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TrackOrderValues>({
    defaultValues: {
      orderId: "",
      phone: "",
    },
  });

  const onSubmit = (values: TrackOrderValues) => {
    setNotFoundMessage(null);
    const parsed = trackOrderSchema.safeParse(values);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof TrackOrderValues | undefined;
        if (field) setError(field, { message: issue.message });
      }
      return;
    }

    const found = findOrder(parsed.data.orderId, parsed.data.phone);
    if (!found) {
      setMatchedOrder(null);
      setNotFoundMessage(
        "No matching order was found for that Order ID and mobile number in this session."
      );
      return;
    }

    setMatchedOrder(found);
  };

  if (!hasHydrated) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background py-10 px-4">
        <div className="max-w-3xl mx-auto h-80 bg-surface border border-border rounded animate-pulse" />
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background py-8 sm:py-12 px-3 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header & Lookup Card */}
        <section className="bg-surface border border-border rounded p-5 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/10 text-primary p-2.5 rounded">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
                Track Your Order
              </h1>
              <p className="text-xs sm:text-sm text-text-secondary">
                Enter your Order ID and mobile number to view your order details.
              </p>
            </div>
          </div>

          <div className="rounded border border-secondary/60 bg-primary/5 px-3.5 py-2 text-xs text-text-secondary flex items-center gap-2 mb-6">
            <FlaskConical className="w-4 h-4 text-primary shrink-0" />
            <span>
              <strong className="text-primary">Prototype Mode:</strong> Looks up
              mock guest orders placed in this browser tab session.
            </span>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
          >
            <div className="sm:col-span-5">
              <label
                htmlFor="track-orderId"
                className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
              >
                Order ID <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
                <input
                  id="track-orderId"
                  type="text"
                  placeholder="HLF-123456"
                  {...register("orderId")}
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all uppercase"
                />
              </div>
              {errors.orderId ? (
                <p className="text-xs text-destructive mt-1">
                  {errors.orderId.message}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="track-phone"
                className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
              >
                Mobile Number <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
                <input
                  id="track-phone"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  {...register("phone")}
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              {errors.phone ? (
                <p className="text-xs text-destructive mt-1">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2 sm:pt-[26px]">
              <Button
                id="track-order-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[42px] gap-1.5 font-semibold"
              >
                <Search className="w-4 h-4" />
                Track
              </Button>
            </div>
          </form>

          {notFoundMessage ? (
            <p
              role="status"
              className="mt-4 text-xs sm:text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded px-3.5 py-2.5"
            >
              {notFoundMessage}
            </p>
          ) : null}
        </section>

        {/* Order Information Result */}
        {matchedOrder ? (
          <section className="bg-surface border border-border rounded p-5 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Order Found
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary">
                  {matchedOrder.orderId}
                </h2>
                <p className="text-xs text-text-secondary mt-0.5">
                  Placed on{" "}
                  {new Date(matchedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold w-max">
                <CheckCircle2 className="w-4 h-4" />
                Confirmed · Preparing Dispatch
              </span>
            </div>

            {/* Mock Delivery Progress */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Order Confirmed", icon: PackageCheck, done: true },
                { label: "Boutique Packing", icon: Clock, done: true },
                { label: "Out for Delivery", icon: Truck, done: false },
                { label: "Delivered", icon: MapPin, done: false },
              ].map(({ label, icon: Icon, done }) => (
                <div
                  key={label}
                  className={`p-3 rounded border text-xs flex items-center gap-2 ${
                    done
                      ? "border-primary/40 bg-primary/5 text-text-primary font-semibold"
                      : "border-border bg-background text-text-secondary"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      done ? "text-primary" : "text-text-secondary/60"
                    }`}
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Delivery & Payment Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-border text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-1">
                  Delivering To
                </p>
                <p className="font-semibold text-text-primary">
                  {matchedOrder.customerName}
                </p>
                <p className="text-text-secondary">{matchedOrder.phone}</p>
                <p className="text-text-secondary mt-0.5">
                  {matchedOrder.address}, {matchedOrder.areaLabel}
                </p>
                {matchedOrder.notes ? (
                  <p className="text-xs text-text-secondary mt-1">
                    Note: {matchedOrder.notes}
                  </p>
                ) : null}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-1">
                  Payment Method
                </p>
                <p className="font-semibold text-text-primary">
                  {matchedOrder.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "Online Payment (Mock / Demo)"}
                </p>
                <p className="text-text-secondary mt-0.5">
                  Total: ৳{matchedOrder.grandTotal.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Ordered Items */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Items (
                {matchedOrder.items.reduce((sum, i) => sum + i.quantity, 0)})
              </p>
              {matchedOrder.items.map((item) => (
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

            {/* Cost Breakdown */}
            <div className="pt-4 border-t border-border space-y-1.5 text-sm">
              <div className="flex justify-between text-text-secondary">
                <span>Items Price</span>
                <span>৳{matchedOrder.originalSubtotal.toLocaleString()}</span>
              </div>
              {matchedOrder.discountTotal > 0 ? (
                <div className="flex justify-between text-emerald-700">
                  <span>Product Discounts</span>
                  <span>-৳{matchedOrder.discountTotal.toLocaleString()}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span>৳{matchedOrder.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Delivery Fee</span>
                <span>৳{matchedOrder.deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-text-primary pt-2 border-t border-border">
                <span>Grand Total</span>
                <span>৳{matchedOrder.grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
