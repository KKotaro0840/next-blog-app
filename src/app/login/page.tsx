"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/app/_hooks/useAuth";
import { sendJson } from "@/app/_hooks/useResource";

export default function Login() {
  const { usingSupabase } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      await sendJson("/api/auth/login", "POST", { email, password });
      window.dispatchEvent(new Event("auth-change"));
      router.replace("/admin"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "ログインできませんでした"); }
    finally { setBusy(false); }
  }
  return <main className="container narrow">
    <div className="eyebrow"><span className="line" /> ADMIN ACCESS</div><h1>ログイン</h1>
    <form className="panel form" onSubmit={submit}>
      <p>管理画面を利用するにはログインしてください。</p>
      {usingSupabase && <label>メールアドレス<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label>}
      <label>パスワード<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="primary" disabled={busy}>{busy ? "確認中…" : "ログイン"}</button>
    </form>
  </main>;
}

