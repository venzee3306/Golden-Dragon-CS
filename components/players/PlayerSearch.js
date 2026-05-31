"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function PlayerSearch({ value, onChange }) {
  return (
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
      <Input
        placeholder="Search by ID, name, or email..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 bg-zinc-900 border-amber-500/15"
      />
    </div>
  );
}
