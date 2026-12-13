import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Area } from "@/types/location";

interface LocationState {
  selectedArea: Area | null;
  isLocationModalOpen: boolean;
}

interface LocationActions {
  setSelectedArea: (area: Area) => void;
  clearSelectedArea: () => void;
  openLocationModal: () => void;
  closeLocationModal: () => void;
}

type LocationStore = LocationState & LocationActions;

export const useLocationStore = create<LocationStore>()(
  persist(
    (set) => ({
      // State
      selectedArea: null,
      isLocationModalOpen: false,

      // Actions
      setSelectedArea: (area) =>
        set({ selectedArea: area, isLocationModalOpen: false }),

      clearSelectedArea: () => set({ selectedArea: null }),

      openLocationModal: () => set({ isLocationModalOpen: true }),

      closeLocationModal: () => set({ isLocationModalOpen: false }),
    }),
    {
      name: "search-location.store",
      storage: createJSONStorage(() => sessionStorage),
      // Only persist the selectedArea — modal state should always reset on load
      partialize: (state) => ({ selectedArea: state.selectedArea }),
    }
  )
);
