"use client";

import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import { useLocationStore } from "@/store/locationStore";
import { useAuthStore } from "@/store/authStore";
import { useOrderStore, type MockOrder } from "@/store/orderStore";
import { areas, getProductById, getStoreById } from "@/mock";

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number"),
  areaId: z.string().min(1, "Please select a delivery area before ordering"),
  address: z
    .string()
    .trim()
    .min(5, "Please enter your house, road, and flat details"),
  notes: z.string().trim().optional(),
  paymentMethod: z.enum(["cod", "online-mock"]),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

function useStoresHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const unsubCart = useCartStore.persist.onFinishHydration(onStoreChange);
      const unsubLoc =
        useLocationStore.persist.onFinishHydration(onStoreChange);
      const unsubAuth = useAuthStore.persist.onFinishHydration(onStoreChange);
      return () => {
        unsubCart();
        unsubLoc();
        unsubAuth();
      };
    },
    () =>
      useCartStore.persist.hasHydrated() &&
      useLocationStore.persist.hasHydrated() &&
      useAuthStore.persist.hasHydrated(),
    () => false
  );
}

export default function CheckoutView() {
  const router = useRouter();
  const hasHydrated = useStoresHydrated();
  const { items, clearCart, openCart } = useCartStore();
  const { selectedArea, openLocationModal } = useLocationStore();
  const authUser = useAuthStore((state) => state.user);
  const setLastOrder = useOrderStore((state) => state.setLastOrder);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      areaId: "",
      address: "",
      notes: "",
      paymentMethod: "cod",
    },
  });

  // Pre-fill area and signed-in user contact details once hydrated
  useEffect(() => {
    if (!hasHydrated) return;
    if (selectedArea?.id) {
      setValue("areaId", selectedArea.id, { shouldValidate: true });
    }
    if (authUser) {
      if (authUser.fullName) setValue("fullName", authUser.fullName);
      if (authUser.phone) setValue("phone", authUser.phone);
    }
  }, [hasHydrated, selectedArea?.id, authUser, setValue]);

  const selectedPayment = watch("paymentMethod");

  if (!hasHydrated) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="h-8 w-48 bg-border/60 rounded animate-pulse mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="lg:col-span-7 h-96 bg-surface border border-border rounded animate-pulse" />
            <div className="lg:col-span-5 h-80 bg-surface border border-border rounded animate-pulse" />
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-surface border border-border rounded p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded bg-primary/10 border border-secondary/40 mb-5">
            <ShoppingBag className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-2">
            Your bag is empty
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed mb-6">
            Add some items from local boutiques before heading to checkout.
          </p>
          <Button href="/products" className="w-full sm:w-auto gap-2">
            <ArrowLeft className="w-4 h-4" />
            Browse Products
          </Button>
        </div>
      </main>
    );
  }

  // Transparent item, discount, and delivery calculations
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const originalSubtotal = items.reduce((sum, item) => {
    const unitOriginal =
      item.originalPrice ??
      getProductById(item.productId)?.originalPrice ??
      item.price;
    return sum + Math.max(unitOriginal, item.price) * item.quantity;
  }, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountTotal = Math.max(0, originalSubtotal - subtotal);

  const uniqueStoreIds = Array.from(new Set(items.map((item) => item.storeId)));
  const storeDeliveries = uniqueStoreIds.map((storeId) => {
    const store = getStoreById(storeId);
    const isSameNeighborhood =
      selectedArea && store ? store.areaId === selectedArea.id : false;
    return {
      storeId,
      storeName: store?.name ?? "Local Boutique",
      storeArea: store?.areaName ?? "Dhaka",
      fee: store?.deliveryFee ?? 60,
      eta: isSameNeighborhood
        ? (store?.estimatedDelivery ?? "30-45 mins")
        : "1-2 hours",
      isSameNeighborhood,
    };
  });

  const deliveryFee = storeDeliveries.reduce((sum, s) => sum + s.fee, 0);
  const grandTotal = subtotal + deliveryFee;

  const hasSameNeighborhoodStore = storeDeliveries.some(
    (s) => s.isSameNeighborhood
  );

  const onSubmit = (values: CheckoutFormValues) => {
    const resolvedAreaId = values.areaId || selectedArea?.id || "";
    const parsed = checkoutSchema.safeParse({
      ...values,
      areaId: resolvedAreaId,
    });

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof CheckoutFormValues | undefined;
        if (field) {
          setError(field, { message: issue.message });
        }
      }
      return;
    }

    const matchedArea = areas.find((a) => a.id === parsed.data.areaId);
    const areaLabel = matchedArea
      ? `${matchedArea.name}, ${matchedArea.city}`
      : selectedArea
        ? `${selectedArea.name}, ${selectedArea.city}`
        : parsed.data.areaId;

    // 1. Create mock order
    const mockOrder: MockOrder = {
      orderId: `HLF-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: parsed.data.fullName,
      phone: parsed.data.phone,
      areaLabel,
      address: parsed.data.address,
      notes: parsed.data.notes || undefined,
      paymentMethod: parsed.data.paymentMethod,
      items: [...items],
      originalSubtotal,
      discountTotal,
      subtotal,
      deliveryFee,
      grandTotal,
      createdAt: new Date().toISOString(),
    };

    // 2. Persist mock order, then clear cart only after simulated order creation succeeds
    setLastOrder(mockOrder);
    clearCart();
    router.push("/order-success");
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Top bar */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue shopping
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            {authUser ? "Checkout" : "Guest Checkout"}
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
            {authUser
              ? `Signed in as ${authUser.fullName} — confirm your delivery details below.`
              : "No account needed — enter your contact and delivery details to place your order."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          {/* Left Column: Customer Contact, Delivery Area & Address, Payment */}
          <div className="lg:col-span-7 space-y-5">
            <section className="bg-surface border border-border rounded p-4 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <div className="bg-primary/10 text-primary p-2 rounded">
                  <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-text-primary">
                    Contact &amp; Delivery Information
                  </h2>
                  <p className="text-xs text-text-secondary">
                    Required for hyperlocal courier delivery
                  </p>
                </div>
              </div>

              {/* Delivery Availability Banner guided by selectedArea */}
              {selectedArea ? (
                <div className="rounded border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Delivery available to {selectedArea.name},{" "}
                      {selectedArea.city}
                    </p>
                    <p className="text-emerald-800/90 mt-0.5">
                      {hasSameNeighborhoodStore
                        ? "Express neighborhood dispatch available (30–45 mins from local stores)."
                        : "City-wide hyperlocal courier dispatch available (1–2 hours)."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded border border-amber-300 bg-amber-50 px-3.5 py-3 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">
                        Delivery area not selected
                      </p>
                      <p className="text-amber-800 mt-0.5">
                        Choose your area to confirm delivery availability.
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={openLocationModal}
                    className="shrink-0 bg-surface"
                  >
                    Select Area
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
                    <input
                      id="checkout-fullName"
                      type="text"
                      placeholder="e.g. Ayesha Rahman"
                      {...register("fullName")}
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  {errors.fullName ? (
                    <p className="text-xs text-destructive mt-1">
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
                  >
                    Mobile Number <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
                    <input
                      id="checkout-phone"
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
              </div>

              {/* Delivery Area (Read-only / Disabled) */}
              <div>
                <label
                  htmlFor="checkout-area"
                  className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
                >
                  Delivery Area <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
                  <input
                    id="checkout-area"
                    type="text"
                    readOnly
                    disabled
                    value={
                      selectedArea
                        ? `${selectedArea.name} (${selectedArea.city})`
                        : "No delivery area selected"
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded border border-border bg-background text-text-secondary cursor-not-allowed outline-none"
                  />
                </div>
                {errors.areaId ? (
                  <p className="text-xs text-destructive mt-1">
                    {errors.areaId.message}
                  </p>
                ) : null}
              </div>

              {/* Street / House Address */}
              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
                >
                  Full Delivery Address <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  placeholder="House / Holding no., Road, Block, Floor / Flat..."
                  {...register("address")}
                  className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
                {errors.address ? (
                  <p className="text-xs text-destructive mt-1">
                    {errors.address.message}
                  </p>
                ) : null}
              </div>

              {/* Optional Delivery Note */}
              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
                >
                  Delivery Note{" "}
                  <span className="text-text-secondary font-normal">
                    (Optional)
                  </span>
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  placeholder="Landmark, gate instructions, or preferred call time"
                  {...register("notes")}
                  className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-surface border border-border rounded p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-text-primary">
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-start gap-3 p-3.5 rounded border cursor-pointer transition-all ${
                    selectedPayment === "cod"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-surface hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="cod"
                    {...register("paymentMethod")}
                    className="mt-1 accent-primary"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-sm text-text-primary">
                      <Banknote className="w-4 h-4 text-primary" />
                      Cash on Delivery
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Pay in cash when your order arrives
                    </p>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded border cursor-pointer transition-all ${
                    selectedPayment === "online-mock"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-surface hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="online-mock"
                    {...register("paymentMethod")}
                    className="mt-1 accent-primary"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 font-semibold text-sm text-text-primary">
                      <CreditCard className="w-4 h-4 text-primary" />
                      <span>Online Payment</span>
                      <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-secondary/30 text-primary-hover">
                        Mock / Demo
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Simulated bKash / Nagad / Card — no real charge
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary & Transparent Calculations */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="bg-surface border border-border rounded p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                <h2 className="text-base sm:text-lg font-bold text-text-primary">
                  Order Summary ({totalUnits}{" "}
                  {totalUnits === 1 ? "item" : "items"})
                </h2>
                <button
                  type="button"
                  onClick={openCart}
                  className="text-xs font-semibold text-primary hover:text-primary-hover hover:underline cursor-pointer"
                >
                  Edit bag
                </button>
              </div>

              {/* Product List */}
              <ul className="divide-y divide-border max-h-80 overflow-y-auto pr-1">
                {items.map((item) => {
                  const store = getStoreById(item.storeId);
                  const lineTotal = item.price * item.quantity;
                  const unitOriginal =
                    item.originalPrice ??
                    getProductById(item.productId)?.originalPrice;
                  const lineOriginal =
                    unitOriginal && unitOriginal > item.price
                      ? unitOriginal * item.quantity
                      : null;

                  return (
                    <li
                      key={item.key}
                      className="py-3 first:pt-0 last:pb-0 flex items-start gap-3"
                    >
                      <div className="relative w-14 h-14 rounded border border-border bg-background overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-text-primary truncate">
                          {item.name}
                        </p>
                        {store ? (
                          <p className="text-[11px] font-medium text-primary truncate">
                            {store.name}
                          </p>
                        ) : null}
                        <p className="text-xs text-text-secondary mt-0.5">
                          {item.quantity} × ৳{item.price.toLocaleString()}
                          {item.size ? ` · ${item.size}` : ""}
                          {item.color ? ` · ${item.color}` : ""}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-extrabold text-text-primary">
                          ৳{lineTotal.toLocaleString()}
                        </p>
                        {lineOriginal ? (
                          <p className="text-[11px] text-text-secondary/70 line-through">
                            ৳{lineOriginal.toLocaleString()}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Cost Breakdown */}
              <div className="pt-3 border-t border-border space-y-2 text-sm">
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Items Price ({totalUnits})</span>
                  <span className="font-medium text-text-primary">
                    ৳{originalSubtotal.toLocaleString()}
                  </span>
                </div>

                {discountTotal > 0 ? (
                  <div className="flex items-center justify-between text-emerald-700">
                    <span className="inline-flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" />
                      Product Discounts
                    </span>
                    <span className="font-semibold">
                      -৳{discountTotal.toLocaleString()}
                    </span>
                  </div>
                ) : null}

                <div className="flex items-center justify-between text-text-secondary">
                  <span>Subtotal</span>
                  <span className="font-semibold text-text-primary">
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>

                {storeDeliveries.map((s) => (
                  <div
                    key={s.storeId}
                    className="flex items-center justify-between text-xs text-text-secondary"
                  >
                    <span className="inline-flex items-center gap-1 truncate pr-2">
                      <Clock className="w-3 h-3 text-primary shrink-0" />
                      Delivery ({s.storeName} · {s.eta})
                    </span>
                    <span className="font-medium text-text-primary shrink-0">
                      ৳{s.fee.toLocaleString()}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between text-text-secondary">
                  <span>Total Delivery Fee</span>
                  <span className="font-semibold text-text-primary">
                    ৳{deliveryFee.toLocaleString()}
                  </span>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-base sm:text-lg font-extrabold text-text-primary">
                  <span>Grand Total</span>
                  <span>৳{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <Button
                id="checkout-place-order"
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 text-sm sm:text-base font-bold"
              >
                Place Order · ৳{grandTotal.toLocaleString()}
              </Button>

              <p className="text-[11px] text-text-secondary flex items-center justify-center gap-1.5 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                Verified local boutique dispatch · 48-hour easy exchange
              </p>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
