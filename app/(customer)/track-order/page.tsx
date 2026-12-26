import type { Metadata } from "next";
import TrackOrderView from "@/components/orders/TrackOrderView";

export const metadata: Metadata = {
  title: "Track Order | Bazaro — Hyper-Local Fashion",
  description:
    "Track your guest or customer order using your Order ID and mobile number.",
};

export default function TrackOrderPage() {
  return <TrackOrderView />;
}
