"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, Phone, User, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import PrototypeAuthBanner from "@/components/auth/PrototypeAuthBanner";
import { useAuthStore } from "@/store/authStore";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?880|0)?1[3-9]\d{8}$/, "Enter a valid Bangladesh mobile number"),
});

type RegisterValues = z.infer<typeof registerSchema>;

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
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof RegisterValues | undefined;
        if (field) setError(field, { message: issue.message });
      }
      return;
    }

    startPhoneAuth({
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      mode: "register",
    });
    router.push("/verify-phone");
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-surface border border-border rounded p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-primary/10 text-primary p-2.5 rounded">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
              Create Account
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Register with your name and mobile number
            </p>
          </div>
        </div>

        <PrototypeAuthBanner />

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="register-fullName"
              className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
            >
              Full Name <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
              <input
                id="register-fullName"
                type="text"
                placeholder="e.g. Ayesha Rahman"
                autoComplete="name"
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

          <div>
            <label
              htmlFor="register-phone"
              className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5"
            >
              Mobile Number <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
              <input
                id="register-phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                autoComplete="tel"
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

          <Button
            id="register-submit"
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 gap-2 font-semibold"
          >
            Send Mock OTP
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <p className="mt-6 pt-5 border-t border-border text-center text-xs sm:text-sm text-text-secondary">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:text-primary-hover hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
