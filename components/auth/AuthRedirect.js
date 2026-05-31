"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AUTH_STORAGE_KEY } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

export function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem(AUTH_STORAGE_KEY);
    router.replace(auth ? "/dashboard" : "/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950">
      <div className="space-y-4 w-64">
        <Skeleton className="h-8 w-full bg-zinc-800" />
        <Skeleton className="h-4 w-3/4 bg-zinc-800" />
      </div>
    </div>
  );
}
