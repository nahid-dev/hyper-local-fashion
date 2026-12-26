import type { Metadata } from "next";
import OrderSuccessView from "@/components/checkout/OrderSuccessView";

export const metadata: Metadata = {
  title: "Order Confirmed | Bazaro — Hyper-Local Fashion",
  description: "Your mock hyperlocal fashion order confirmation.",
};

export default function OrderSuccessPage() {
  return <OrderSuccessView />;
}
