"use client";

import { MapPin, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useLocationStore } from "@/store/locationStore";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";

function useClientHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const unsubCart = useCartStore.persist.onFinishHydration(onStoreChange);
      const unsubAuth = useAuthStore.persist.onFinishHydration(onStoreChange);
      return () => {
        unsubCart();
        unsubAuth();
      };
    },
    () =>
      useCartStore.persist.hasHydrated() &&
      useAuthStore.persist.hasHydrated(),
    () => false
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { selectedArea, openLocationModal } = useLocationStore();
  const isHydrated = useClientHydrated();
  const cartItems = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);
  const authUser = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const cartItemCount = isHydrated
    ? cartItems.reduce((total, item) => total + item.quantity, 0)
    : 0;
  const signedInUser = isHydrated ? authUser : null;

  return (
    <nav className="sticky top-0 z-50 w-full bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-0 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 cursor-pointer shrink-0">
          <img
            src="/images/main.png"
            alt="Bazaro"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-text-primary font-medium hover:text-primary transition-colors">Home</Link>
          <Link href="/products" className="text-text-secondary font-medium hover:text-primary transition-colors">Products</Link>
          <Link href="/track-order" className="text-text-secondary font-medium hover:text-primary transition-colors">Track Order</Link>
          <Link href="/seller/dashboard" className="text-text-secondary font-medium hover:text-primary transition-colors">Seller Portal</Link>
          <a href="#" className="text-text-secondary font-medium hover:text-primary transition-colors">About</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {signedInUser ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                <User className="w-4 h-4 text-primary" />
                {signedInUser.fullName}
              </span>
              <button
                type="button"
                onClick={logout}
                className="text-xs font-medium text-text-secondary hover:text-primary hover:underline cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-text-primary font-medium hover:text-primary transition-colors hover:underline">Sign In</Link>
              <Button href="/register" variant="outline">Register</Button>
            </>
          )}

          {selectedArea ? (
            /* Location selected — show area name + Change button */
            <div className="flex items-center gap-2 bg-secondary/20 border border-secondary/50 rounded px-3 py-2">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm font-semibold text-primary-hover max-w-[120px] truncate">
                {selectedArea.name}
              </span>
              <button
                id="navbar-change-location"
                onClick={openLocationModal}
                className="text-xs font-medium text-primary hover:text-primary-hover hover:underline transition-colors cursor-pointer ml-1"
              >
                Change
              </button>
            </div>
          ) : (
            /* No location — show Shop Nearby button */
            <Button id="navbar-shop-nearby" onClick={openLocationModal}>
              Shop Nearby
            </Button>
          )}
          {cartItemCount > 0 ? (
            <button
              id="navbar-cart-button"
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartItemCount} ${cartItemCount === 1 ? "item" : "items"})`}
              className="relative p-2 rounded text-text-primary hover:text-primary hover:bg-background transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center leading-none">
                {cartItemCount}
              </span>
            </button>
          ) : null}
        </div>

        <div className="md:hidden flex items-center gap-2">
          {cartItemCount > 0 ? (
            <button
              id="mobile-cart-button"
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartItemCount} ${cartItemCount === 1 ? "item" : "items"})`}
              className="relative p-2 rounded text-text-primary hover:text-primary hover:bg-background transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center leading-none">
                {cartItemCount}
              </span>
            </button>
          ) : null}
          <button
            className="p-2 text-text-secondary cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border px-4 py-4 space-y-3">
          {[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: "Track Order", href: "/track-order" },
            { label: "Seller Portal", href: "/seller/dashboard" },
            { label: "About", href: "#" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-text-primary font-medium py-2 hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            {signedInUser ? (
              <div className="flex items-center justify-between px-3 py-2 rounded border border-border bg-background">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                  <User className="w-4 h-4 text-primary" />
                  {signedInUser.fullName}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs font-medium text-primary hover:underline cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button href="/login" variant="outline">Sign In</Button>
                <Button href="/register" variant="outline">Register</Button>
              </div>
            )}

            {selectedArea ? (
              <div className="flex items-center justify-between bg-secondary/20 border border-secondary/50 rounded px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary-hover">{selectedArea.name}</span>
                </div>
                <button
                  id="mobile-change-location"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLocationModal();
                  }}
                  className="text-xs font-medium text-primary hover:text-primary-hover hover:underline transition-colors cursor-pointer"
                >
                  Change
                </button>
              </div>
            ) : (
              <Button
                id="mobile-shop-nearby"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLocationModal();
                }}
              >
                Shop Nearby
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}