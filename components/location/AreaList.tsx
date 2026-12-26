"use client";

import { Check, MapPin } from "lucide-react";
import type { Area } from "@/types/location";

interface AreaListProps {
  areas: Area[];
  selectedArea: Area | null;
  onSelect: (area: Area) => void;
}

export default function AreaList({ areas, selectedArea, onSelect }: AreaListProps) {
  if (areas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <MapPin className="w-8 h-8 text-secondary mb-2" />
        <p className="text-sm text-text-secondary font-medium">No areas found</p>
        <p className="text-xs text-text-secondary/80 mt-1">Try a different search term</p>
      </div>
    );
  }

  // Group areas by city for cleaner UX
  const groupedAreas = areas.reduce<Record<string, Area[]>>((acc, area) => {
    if (!acc[area.city]) acc[area.city] = [];
    acc[area.city].push(area);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.entries(groupedAreas).map(([city, cityAreas]) => (
        <div key={city}>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5 px-1">
            {city}
          </p>
          <ul className="space-y-0.5">
            {cityAreas.map((area) => {
              const isSelected = selectedArea?.id === area.id;
              return (
                <li key={area.id}>
                  <button
                    id={`area-${area.id}`}
                    onClick={() => onSelect(area)}
                    className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded text-sm font-medium transition-all cursor-pointer group ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "text-text-primary hover:bg-primary/10 hover:text-primary-hover"
                    }`}
                  >
                    <span>{area.name}</span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-white shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
