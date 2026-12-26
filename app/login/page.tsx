import type { Metadata } from "next";
import LoginView from "@/components/auth/LoginView";

export const metadata: Metadata = {
  title: "Sign In | Bazaro — Hyper-Local Fashion",
  description: "Sign in to Bazaro with prototype phone OTP verification.",
};

export default function LoginPage() {
  return <LoginView />;
}
