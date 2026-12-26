import type { Metadata } from "next";
import VerifyPhoneView from "@/components/auth/VerifyPhoneView";

export const metadata: Metadata = {
  title: "Verify Phone | Bazaro — Hyper-Local Fashion",
  description: "Verify your mobile number using the prototype OTP flow.",
};

export default function VerifyPhonePage() {
  return <VerifyPhoneView />;
}
