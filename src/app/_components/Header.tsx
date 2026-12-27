"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/app/_hooks/useAuth";

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>;
}
export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const { authenticated, loading } = useAuth();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("auth-change"));
    router.push("/");
    router.refresh();
  }
  return <header className="site-header">
    <div className="header-inner">
      <Link href="/" className="brand"><BrandMark /><span>Fieldnotes<small>STUDENT JOURNAL</small></span></Link>
      <nav aria-label="メインナビゲーション">
        <Link className={path === "/" ? "active" : ""} href="/">記事一覧</Link>
        <Link className={path === "/about" ? "active" : ""} href="/about">About</Link>
        {!loading && (authenticated ? <>
          <Link className={path.startsWith("/admin") ? "active" : ""} href="/admin">管理画面</Link>
          <button className="nav-button" onClick={() => void logout()}>ログアウト</button>
        </> : <Link className="nav-login" href="/login">ログイン <span aria-hidden="true">↗</span></Link>)}
      </nav>
    </div>
  </header>;
}

