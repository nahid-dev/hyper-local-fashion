"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthSplitLayout from "@/components/auth/AuthSplitLayout";
import PrototypeAuthBanner from "@/components/auth/PrototypeAuthBanner";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number"),
});

type RegisterValues = z.infer<typeof registerSchema>;

/** The +880 prefix is shown in the UI, so store every accepted format as 01XXXXXXXXX. */
function toLocalPhone(phone: string): string {
  return `0${phone.replace(/^(\+?880|0)/, "")}`;
}

const fieldClasses =
  "h-12 rounded border bg-surface transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20";
const inputClasses =
  "h-full w-full min-w-0 rounded bg-transparent px-3.5 text-base text-text-primary placeholder:text-text-secondary/70 outline-none";

export default function RegisterView() {
  const router = useRouter();
  const startPhoneAuth = useAuthStore((state) => state.startPhoneAuth);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    defaultValues: { fullName: "", phone: "" },
  });

  const onSubmit = (values: RegisterValues) => {
    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue, index) => {
        const field = issue.path[0] as keyof RegisterValues | undefined;
        if (field) {
          setError(
            field,
            { message: issue.message },
            { shouldFocus: index === 0 }
          );
        }
      });
      return;
    }

    startPhoneAuth({
      fullName: parsed.data.fullName,
      phone: toLocalPhone(parsed.data.phone),
      mode: "register",
    });
    router.push("/verify-phone");
  };

  return (
    <AuthSplitLayout>
      <p className="text-sm font-medium text-text-secondary">Step 1 of 2</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
        Create your account
      </h1>
      <p className="mt-3 text-base leading-relaxed text-text-secondary">
        We&apos;ll fill in your name and number at checkout. Next, you&apos;ll
        verify your phone.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-8 space-y-5"
      >
        <div>
          <label
            htmlFor="register-fullName"
            className="mb-2 block text-sm font-semibold text-text-primary"
          >
            Full name
          </label>
          <div
            className={cn(
              fieldClasses,
              errors.fullName ? "border-destructive" : "border-text-secondary/50"
            )}
          >
            <input
              id="register-fullName"
              type="text"
              placeholder="e.g. Ayesha Rahman"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "register-fullName-error" : undefined
              }
              {...register("fullName")}
              className={inputClasses}
            />
          </div>
          {errors.fullName ? (
            <p
              id="register-fullName-error"
              role="alert"
              className="mt-1.5 text-sm text-destructive"
            >
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="register-phone"
            className="mb-2 block text-sm font-semibold text-text-primary"
          >
            Mobile number
          </label>
          <div
            className={cn(
              fieldClasses,
              "flex items-center",
              errors.phone ? "border-destructive" : "border-text-secondary/50"
            )}
          >
            <span
              aria-hidden="true"
              className="flex h-full shrink-0 items-center border-r border-border px-3.5 text-base text-text-secondary"
            >
              +880
            </span>
            <input
              id="register-phone"
              type="tel"
              placeholder="1XXXXXXXXX"
              autoComplete="tel"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "register-phone-error" : undefined
              }
              {...register("phone")}
              className={inputClasses}
            />
          </div>
          {errors.phone ? (
            <p
              id="register-phone-error"
              role="alert"
              className="mt-1.5 text-sm text-destructive"
            >
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <Button
          id="register-submit"
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full gap-2 font-semibold"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <p className="mt-6 text-sm text-text-secondary">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:text-primary-hover hover:underline"
        >
          Sign in
        </Link>
      </p>
      <p className="mt-2 mb-8 text-sm text-text-secondary">
        Just looking?{" "}
        <Link
          href="/products"
          className="font-semibold text-primary hover:text-primary-hover hover:underline"
        >
          Shop as a guest
        </Link>
      </p>

      <PrototypeAuthBanner />
    </AuthSplitLayout>
  );
}
