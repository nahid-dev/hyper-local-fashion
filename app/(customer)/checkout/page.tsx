import type { Metadata } from "next";
import CheckoutView from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Guest Checkout | HLF — Hyper-Local Fashion",
  description:
    "Complete your hyperlocal fashion order in minutes with guest checkout.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
