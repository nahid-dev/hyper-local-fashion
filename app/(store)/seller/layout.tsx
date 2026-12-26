import type { Metadata } from "next";
import SellerShell from "@/components/seller/SellerShell";

export const metadata: Metadata = {
  title: "Seller Portal | Bazaro — Hyper-Local Fashion",
  description:
    "Manage your local fashion boutique products, incoming orders, and store profile.",
};

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SellerShell>{children}</SellerShell>;
}
