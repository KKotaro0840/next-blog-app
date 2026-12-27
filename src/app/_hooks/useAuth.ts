"use client";
import { useEffect, useState } from "react";

export function useAuth() {
  const [state, setState] = useState({ loading: true, authenticated: false, usingSupabase: false });
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        const data = await res.json() as { authenticated: boolean; usingSupabase: boolean };
        if (active) setState({ loading: false, ...data });
      } catch {
        if (active) setState({ loading: false, authenticated: false, usingSupabase: false });
      }
    };
    void refresh();
    window.addEventListener("auth-change", refresh);
    return () => { active = false; window.removeEventListener("auth-change", refresh); };
  }, []);
  return state;
}

