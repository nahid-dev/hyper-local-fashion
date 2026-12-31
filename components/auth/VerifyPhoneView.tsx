"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthSplitLayout from "@/components/auth/AuthSplitLayout";
import PrototypeAuthBanner from "@/components/auth/PrototypeAuthBanner";
import { MOCK_OTP_CODE, useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/lib/utils";

const OTP_LENGTH = 6;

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
  const [isRedirecting, setIsRedirecting] = useState(false);
  const otpInputRef = useRef<HTMLInputElement>(null);

  // Verifying clears the pending phone, so hold the placeholder until navigation finishes
  if (!hasHydrated || isRedirecting) {
    return (
      <AuthSplitLayout>
        <div className="h-96 rounded bg-background animate-pulse" />
      </AuthSplitLayout>
    );
  }

  if (!pendingVerification) {
    return (
      <AuthSplitLayout>
        <h1 className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
          No phone number to verify
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">
          Create an account or sign in with your mobile number first.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/register" className="h-12 flex-1 font-semibold">
            Create account
          </Button>
          <Button
            href="/login"
            variant="outline"
            className="h-12 flex-1 font-semibold"
          >
            Sign in
          </Button>
        </div>
      </AuthSplitLayout>
    );
  }

  const showError = (message: string) => {
    setError(message);
    otpInputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp.length !== OTP_LENGTH) {
      showError(`Enter all 6 digits. The demo code is ${MOCK_OTP_CODE}.`);
      return;
    }

    const result = completeVerification(otp);
    if (!result.ok) {
      showError(result.error ?? "Verification failed");
      return;
    }

    setIsRedirecting(true);
    // Preserve cart across login/register flow and route accordingly
    router.push(cartItems.length > 0 ? "/checkout" : "/products");
  };

  const handleResendMockOtp = () => {
    setError(null);
    setResentMessage(
      `No SMS is sent in this prototype. Use ${MOCK_OTP_CODE}.`
    );
  };

  const isRegistering = pendingVerification.mode === "register";

  return (
    <AuthSplitLayout>
      {isRegistering ? (
        <p className="text-sm font-medium text-text-secondary">Step 2 of 2</p>
      ) : null}
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
        Verify your phone
      </h1>
      <p className="mt-3 text-base leading-relaxed text-text-secondary">
        Enter the 6-digit code for{" "}
        <strong className="font-semibold text-text-primary">
          {pendingVerification.phone}
        </strong>
        .{" "}
        <Link
          href={isRegistering ? "/register" : "/login"}
          className="font-semibold text-primary hover:text-primary-hover hover:underline"
        >
          Change number
        </Link>
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="verify-otp"
              className="block text-sm font-semibold text-text-primary"
            >
              Verification code
            </label>
            <button
              type="button"
              onClick={() => {
                setOtp(MOCK_OTP_CODE);
                setError(null);
              }}
              className="text-sm font-semibold text-primary hover:text-primary-hover hover:underline cursor-pointer"
            >
              Fill demo code
            </button>
          </div>

          {/* One real input over six drawn boxes, so paste and SMS autofill keep working */}
          <div className="group relative">
            <input
              ref={otpInputRef}
              id="verify-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH));
                setError(null);
              }}
              onSelect={(e) => {
                // The caret is hidden, so keep it at the end where the next digit goes
                const input = e.currentTarget;
                const end = input.value.length;
                if (
                  input.selectionStart === input.selectionEnd &&
                  input.selectionStart !== end
                ) {
                  input.setSelectionRange(end, end);
                }
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "verify-otp-error" : undefined}
              className="absolute inset-0 z-10 h-full w-full cursor-text text-base opacity-0"
            />
            <div aria-hidden="true" className="grid grid-cols-6 gap-2 sm:gap-3">
              {Array.from({ length: OTP_LENGTH }, (_, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex h-14 items-center justify-center rounded border bg-surface text-2xl font-bold tabular-nums text-text-primary transition-colors",
                    error ? "border-destructive" : "border-text-secondary/50",
                    index === Math.min(otp.length, OTP_LENGTH - 1) &&
                      "group-focus-within:border-primary group-focus-within:ring-2 group-focus-within:ring-primary/20"
                  )}
                >
                  {otp[index] ?? ""}
                </div>
              ))}
            </div>
          </div>
          {error ? (
            <p
              id="verify-otp-error"
              role="alert"
              className="mt-1.5 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}
        </div>

        <Button
          id="verify-otp-submit"
          type="submit"
          className="h-12 w-full gap-2 font-semibold"
        >
          Verify and continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="mt-6 mb-8 text-sm text-text-secondary">
        <p>
          Didn&apos;t get a code?{" "}
          <button
            type="button"
            onClick={handleResendMockOtp}
            className="font-semibold text-primary hover:text-primary-hover hover:underline cursor-pointer"
          >
            Resend code
          </button>
        </p>
        <div role="status">
          {resentMessage ? (
            <p className="mt-2 flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {resentMessage}
            </p>
          ) : null}
        </div>
      </div>

      <PrototypeAuthBanner showOtpHint />
    </AuthSplitLayout>
  );
}
