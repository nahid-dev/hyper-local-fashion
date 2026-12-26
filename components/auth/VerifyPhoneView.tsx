"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import PrototypeAuthBanner from "@/components/auth/PrototypeAuthBanner";
import { MOCK_OTP_CODE, useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";

function useAuthHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useAuthStore.persist.onFinishHydration(onStoreChange),
    () => useAuthStore.persist.hasHydrated(),
    () => false
  );
}

export default function VerifyPhoneView() {
  const router = useRouter();
  const hasHydrated = useAuthHydrated();
  const { pendingVerification, completeVerification } = useAuthStore();
  const cartItems = useCartStore((state) => state.items);

  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [resentMessage, setResentMessage] = useState<string | null>(null);

  if (!hasHydrated) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md h-80 bg-surface border border-border rounded animate-pulse" />
      </main>
    );
  }

  if (!pendingVerification) {
    return (
      <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-surface border border-border rounded p-6 sm:p-8 text-center shadow-sm">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded bg-primary/10 text-primary mb-4">
            <KeyRound className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-text-primary mb-2">
            No phone number to verify
          </h1>
          <p className="text-sm text-text-secondary mb-6">
            Start from Sign In or Register to receive a prototype verification code.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button href="/login" className="flex-1">
              Go to Sign In
            </Button>
            <Button href="/register" variant="outline" className="flex-1">
              Create Account
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp.trim().length !== 6) {
      setError(`Please enter the 6-digit mock OTP (${MOCK_OTP_CODE}).`);
      return;
    }

    const result = completeVerification(otp);
    if (!result.ok) {
      setError(result.error ?? "Verification failed");
      return;
    }

    // Preserve cart across login/register flow and route accordingly
    router.push(cartItems.length > 0 ? "/checkout" : "/products");
  };

  const handleResendMockOtp = () => {
    setError(null);
    setResentMessage(
      `Mock OTP re-issued (prototype only): use ${MOCK_OTP_CODE}.`
    );
  };

  const backHref =
    pendingVerification.mode === "register" ? "/register" : "/login";

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-surface border border-border rounded p-6 sm:p-8 shadow-sm">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Change phone number
        </Link>

        <div className="flex items-center gap-3 mb-5">
          <div className="bg-primary/10 text-primary p-2.5 rounded">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
              Verify Phone
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Code for{" "}
              <strong className="text-text-primary">
                {pendingVerification.phone}
              </strong>
            </p>
          </div>
        </div>

        <PrototypeAuthBanner showOtpHint />

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="verify-otp"
                className="block text-xs sm:text-sm font-semibold text-text-primary"
              >
                6-Digit Mock OTP <span className="text-destructive">*</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  setOtp(MOCK_OTP_CODE);
                  setError(null);
                }}
                className="text-xs font-semibold text-primary hover:text-primary-hover hover:underline cursor-pointer"
              >
                Fill demo code ({MOCK_OTP_CODE})
              </button>
            </div>
            <input
              id="verify-otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, ""));
                setError(null);
              }}
              placeholder="123456"
              className="w-full px-3.5 py-2.5 text-center text-lg font-bold tracking-[0.35em] rounded border border-border bg-surface text-text-primary placeholder:text-text-secondary/40 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
            {error ? (
              <p className="text-xs text-destructive mt-1.5">{error}</p>
            ) : null}
          </div>

          {resentMessage ? (
            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3 py-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              {resentMessage}
            </p>
          ) : null}

          <Button
            id="verify-otp-submit"
            type="submit"
            className="w-full h-11 font-semibold"
          >
            Verify &amp; Continue
          </Button>
        </form>

        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs text-text-secondary">
          <span>Prototype demo mode</span>
          <button
            type="button"
            onClick={handleResendMockOtp}
            className="font-semibold text-primary hover:text-primary-hover hover:underline cursor-pointer"
          >
            Resend Mock OTP
          </button>
        </div>
      </div>
    </main>
  );
}
