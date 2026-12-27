"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./useAuth";

export function useRouteGuard() {
  const auth = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!auth.loading && !auth.authenticated) router.replace("/login");
  }, [auth.loading, auth.authenticated, router]);
  return !auth.loading && auth.authenticated;
}

