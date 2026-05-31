"use client";

import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        classNames: {
          toast: "gd-card border-amber-500/20 text-zinc-100",
          success: "border-emerald-500/30",
          error: "border-red-500/30",
        },
      }}
    />
  );
}
