"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import { useSellerStore } from "@/store/sellerStore";

function useSellerHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useSellerStore.persist.onFinishHydration(onStoreChange),
    () => useSellerStore.persist.hasHydrated(),
    () => false
  );
}

const NAV_ITEMS = [
  { href: "/seller/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/seller/products", label: "Products", icon: ShoppingBag },
  { href: "/seller/orders", label: "Orders", icon: Package },
  { href: "/seller/settings", label: "Store Settings", icon: Settings },
  { href: "/seller/onboarding", label: "Onboarding", icon: Sparkles },
];

export default function SellerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHydrated = useSellerHydrated();
  const storeProfile = useSellerStore((state) => state.storeProfile);
  const orders = useSellerStore((state) => state.orders);

  const pendingCount = isHydrated
    ? orders.filter((o) => o.status === "pending").length
    : 0;

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Sidebar + Mobile/Tablet Horizontal Nav */}
          <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-24">
            {/* Store Summary Card */}
            <div className="bg-surface border border-border rounded p-4">
              <div className="flex items-start gap-3">
                <div className="bg-primary text-primary-foreground p-2.5 rounded shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Seller Portal
                  </p>
                  <p className="text-sm sm:text-base font-bold text-text-primary truncate">
                    {isHydrated ? storeProfile.name : "Loading store..."}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                        storeProfile.isOpen
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-background text-text-secondary border border-border"
                      }`}
                    >
                      {storeProfile.isOpen ? "Store Open" : "Store Closed"}
                    </span>
                    <span className="text-[11px] text-text-secondary truncate">
                      {storeProfile.areaName}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Seller navigation"
              className="bg-surface border border-border rounded p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible"
            >
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`shrink-0 flex items-center justify-between gap-2.5 px-3 py-2.5 rounded text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-text-secondary hover:text-text-primary hover:bg-background"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{label}</span>
                    </span>
                    {href === "/seller/orders" && pendingCount > 0 ? (
                      <span
                        className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                          isActive
                            ? "bg-surface text-primary"
                            : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {pendingCount}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main Seller Content */}
          <div className="lg:col-span-9 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
