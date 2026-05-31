"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AUTH_STORAGE_KEY } from "@/lib/constants";

export function LoginRedirect({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem(AUTH_STORAGE_KEY)) {
      router.replace("/dashboard");
    }
  }, [router]);

  return children;
}
