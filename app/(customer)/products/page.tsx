"use client";

import { MapPin, ShoppingBag, ArrowRight } from "lucide-react";
import { useLocationStore } from "@/store/locationStore";
import { Button } from "@/components/ui/button";

export default function ProductsPage() {
  const { selectedArea, openLocationModal } = useLocationStore();

  return (
    <main className="min-h-[calc(100vh-80px)] bg-white">
      {selectedArea ? (
        /* ── Area selected — show products context ── */
        <div className="max-w-7xl mx-auto px-4 py-16">
          {/* Location context banner */}
          <div className="bg-mabel-50 border border-mabel-200 rounded px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <div className="flex items-center gap-3">
              <div className="bg-mabel-600 text-white p-2.5 rounded">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-mabel-600 mb-0.5">
                  Browsing products near
                </p>
                <p className="text-xl font-bold text-[#111827]">
                  📍 {selectedArea.name}
                  <span className="text-sm font-medium text-gray-500 ml-2">
                    {selectedArea.city}
                  </span>
                </p>
              </div>
            </div>
            <button
              id="products-change-location"
              onClick={openLocationModal}
              className="text-sm font-semibold text-mabel-600 hover:text-mabel-700 flex items-center gap-1 transition-colors cursor-pointer group"
            >
              Change area
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Placeholder product grid hint */}
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded bg-mabel-50 mb-6">
              <ShoppingBag className="w-9 h-9 text-mabel-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-[#111827] mb-3">
              Products coming soon
            </h1>
            <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
              We&apos;re loading the best local fashion from{" "}
              <span className="font-semibold text-mabel-700">{selectedArea.name}</span>.
              Check back shortly!
            </p>
          </div>
        </div>
      ) : (
        /* ── No area selected — prompt to choose ── */
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded bg-mabel-50 mb-8">
            <MapPin className="w-11 h-11 text-mabel-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#111827] mb-3">
            Set your delivery area first
          </h1>
          <p className="text-gray-500 max-w-sm mx-auto leading-relaxed mb-8">
            Choose your neighbourhood to discover nearby boutiques and fashion
            products available for fast delivery.
          </p>
          <Button
            id="products-select-location"
            className="rounded px-8 py-3 gap-2"
            onClick={openLocationModal}
          >
            <MapPin className="w-4 h-4" />
            Choose My Area
          </Button>
        </div>
      )}
    </main>
  );
}
