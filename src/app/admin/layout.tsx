"use client";
import Link from "next/link";
import { useRouteGuard } from "@/app/_hooks/useRouteGuard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const allowed = useRouteGuard();
  if (!allowed) return <main className="container"><p className="notice">認証状態を確認しています…</p></main>;
  return <main className="container admin">
    <div className="admin-nav" aria-label="管理画面">
      <Link href="/admin">管理トップ</Link><Link href="/admin/posts">記事管理</Link>
      <Link href="/admin/categories">カテゴリ管理</Link><Link href="/">公開サイト ↗</Link>
    </div>
    {children}
  </main>;
}

