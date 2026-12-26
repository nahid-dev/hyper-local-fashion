"use client";

import { Search } from "lucide-react";

interface AreaSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AreaSearch({ value, onChange }: AreaSearchProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
      <input
        id="area-search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search area..."
        autoComplete="off"
        className="w-full pl-10 pr-4 py-2.5 text-sm rounded border border-border bg-background text-text-primary placeholder:text-text-secondary/70 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
      />
    </div>
  );
}
