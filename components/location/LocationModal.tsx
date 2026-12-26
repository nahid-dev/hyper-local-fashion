"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MapPin, X } from "lucide-react";

import { useLocationStore } from "@/store/locationStore";
import { areas } from "@/mock/areas";
import type { Area } from "@/types/location";
import AreaSearch from "./AreaSearch";
import AreaList from "./AreaList";

export default function LocationModal() {
  const router = useRouter();
  const { isLocationModalOpen, selectedArea, closeLocationModal, setSelectedArea } =
    useLocationStore();

  const [searchQuery, setSearchQuery] = useState("");

  // Reset search when modal opens
  useEffect(() => {
    if (isLocationModalOpen) {
      setSearchQuery("");
    }
  }, [isLocationModalOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isLocationModalOpen) {
        closeLocationModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isLocationModalOpen, closeLocationModal]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isLocationModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLocationModalOpen]);

  const filteredAreas = areas.filter(
    (area) =>
      area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      area.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = useCallback(
    (area: Area) => {
      setSelectedArea(area);
      router.push("/products");
    },
    [setSelectedArea, router]
  );

  if (!isLocationModalOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={closeLocationModal}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
      >
        <div
          className="relative w-full max-w-md bg-surface rounded-2xl shadow-2xl border border-border pointer-events-auto flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2.5 rounded-xl">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2
                  id="location-modal-title"
                  className="text-lg font-bold text-text-primary leading-tight"
                >
                  Choose Your Delivery Area
                </h2>
                <p className="text-sm text-text-secondary mt-0.5">
                  Discover nearby stores and products
                </p>
              </div>
            </div>
            <button
              id="location-modal-close"
              onClick={closeLocationModal}
              className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background transition-colors cursor-pointer shrink-0 ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="px-6 py-4">
            <AreaSearch value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Area list — scrollable */}
          <div className="flex-1 overflow-y-auto px-6 pb-6 min-h-0">
            <AreaList
              areas={filteredAreas}
              selectedArea={selectedArea}
              onSelect={handleSelect}
            />
          </div>
        </div>
      </div>
    </>
  );
}
