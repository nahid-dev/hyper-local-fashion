"use client";

import { useSyncExternalStore } from "react";
import { FlaskConical, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { MOCK_OTP_CODE } from "@/store/authStore";

function useCartHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useCartStore.persist.onFinishHydration(onStoreChange),
    () => useCartStore.persist.hasHydrated(),
    () => false
  );
}

interface PrototypeAuthBannerProps {
  showOtpHint?: boolean;
}

export default function PrototypeAuthBanner({
  showOtpHint = false,
}: PrototypeAuthBannerProps) {
  const isCartHydrated = useCartHydrated();
  const cartItems = useCartStore((state) => state.items);
  const cartCount = isCartHydrated
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <div className="space-y-2.5 mb-6">
      <div className="rounded border border-secondary/60 bg-primary/5 px-3.5 py-2.5 text-xs text-text-primary flex items-start gap-2.5">
        <FlaskConical className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-primary uppercase tracking-wide mr-1.5">
            Prototype Mode:
          </span>
          <span className="text-text-secondary">
            {showOtpHint
              ? `Simulated OTP verification — no SMS is sent. Enter mock code ${MOCK_OTP_CODE} to continue.`
              : "Simulated phone login/OTP flow for demo purposes — no real SMS or backend auth is used."}
          </span>
        </div>
      </div>

      {cartCount > 0 ? (
        <div className="rounded border border-border bg-background px-3.5 py-2 text-xs text-text-secondary flex items-center gap-2">
          <ShoppingBag className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>
            Your bag (<strong className="text-text-primary">{cartCount}</strong>{" "}
            {cartCount === 1 ? "item" : "items"}) will be preserved after sign-in.
          </span>
        </div>
      ) : null}
    </div>
  );
}
