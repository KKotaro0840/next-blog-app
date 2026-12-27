"use client";
import { useCallback, useEffect, useState } from "react";

export function useResource<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("データを取得できませんでした");
      setData(await res.json() as T);
    } catch (e) {
      setError(e instanceof Error ? e.message : "通信に失敗しました");
    } finally { setLoading(false); }
  }, [url]);
  useEffect(() => { void Promise.resolve().then(reload); }, [reload]);
  return { data, error, loading, reload };
}
export async function sendJson(url: string, method: string, body?: unknown) {
  const res = await fetch(url, {
    method, headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json() as { error?: string; id?: string };
  if (!res.ok) throw new Error(data.error || "処理に失敗しました");
  return data;
}

