import type { Metadata } from "next";
import RegisterView from "@/components/auth/RegisterView";

export const metadata: Metadata = {
  title: "Register | Bazaro — Hyper-Local Fashion",
  description: "Create a Bazaro account with prototype phone OTP verification.",
};

export default function RegisterPage() {
  return <RegisterView />;
}
