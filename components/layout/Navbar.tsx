"use client";

import { MapPin, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useLocationStore } from "@/store/locationStore";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { selectedArea, openLocationModal } = useLocationStore();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-0 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <Link href="/" className="bg-[#1f7c9b] text-white p-2 rounded">
            <MapPin className="w-6 h-6" />
          </Link>
          <span className="text-2xl font-bold tracking-tight text-[#111827]">HLF</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-[#111827] font-medium hover:text-mabel-600 transition-colors">Home</a>
          <a href="#" className="text-gray-600 font-medium hover:text-mabel-600 transition-colors">Stores</a>
          <a href="#" className="text-gray-600 font-medium hover:text-mabel-600 transition-colors">Categories</a>
          <a href="#" className="text-gray-600 font-medium hover:text-mabel-600 transition-colors">Become a Seller</a>
          <a href="#" className="text-gray-600 font-medium hover:text-mabel-600 transition-colors">About</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-[#111827] font-medium hover:text-mabel-600 transition-colors hover:underline">Sign In</a>
          <Button href="/auth/sign-up" variant="outline">Register</Button>

          {selectedArea ? (
            /* Location selected — show area name + Change button */
            <div className="flex items-center gap-2 bg-mabel-50 border border-mabel-200 rounded px-3 py-2">
              <MapPin className="w-4 h-4 text-mabel-600 shrink-0" />
              <span className="text-sm font-semibold text-mabel-700 max-w-[120px] truncate">
                {selectedArea.name}
              </span>
              <button
                id="navbar-change-location"
                onClick={openLocationModal}
                className="text-xs font-medium text-mabel-600 hover:text-mabel-700 hover:underline transition-colors cursor-pointer ml-1"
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
        </div>

        <button
          className="md:hidden p-2 text-gray-600 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          {["Home", "Stores", "Categories", "Become a Seller", "About"].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-gray-700 font-medium py-2 hover:text-[#1f7c9b] transition-colors"
            >
              {item}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Button href="/auth/sign-in" variant="outline">Sign In</Button>

            {selectedArea ? (
              <div className="flex items-center justify-between bg-mabel-50 border border-mabel-200 rounded px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-mabel-600" />
                  <span className="text-sm font-semibold text-mabel-700">{selectedArea.name}</span>
                </div>
                <button
                  id="mobile-change-location"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLocationModal();
                  }}
                  className="text-xs font-medium text-mabel-600 hover:text-mabel-700 hover:underline transition-colors cursor-pointer"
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