"use client";
import Link from "next/link";
import { useState } from "react";
import { useResource } from "@/app/_hooks/useResource";
import { dateLabel, Tags } from "./ArticleCard";
import type { Category, Post } from "@/lib/posts";

export default function AdminList({ kind }: { kind: "posts" | "categories" }) {
  const { data, loading, error } = useResource<(Post | Category)[]>("/api/" + kind);
  const [query, setQuery] = useState("");
  const posts = kind === "posts";
  const filtered = (data ?? []).filter(item => ("title" in item ? item.title : item.name).toLowerCase().includes(query.toLowerCase()));
  return <>
    <div className="eyebrow"><span className="line" /> {posts ? "POSTS" : "CATEGORIES"}</div>
    <div className="section-head"><h1>{posts ? "記事一覧" : "カテゴリ一覧"}</h1>
      <Link className="primary" href={"/admin/" + kind + "/new"}>＋ {posts ? "記事" : "カテゴリ"}を追加</Link></div>
    <div className="filters"><input aria-label="一覧を検索" placeholder="一覧を検索…" value={query} onChange={e => setQuery(e.target.value)} />
      <span className="count">{filtered.length} 件</span></div>
    {loading && <p className="notice">読み込み中…</p>}
    {error && <p className="error">{error}</p>}
    <div className="admin-list">{filtered.map(item => <div className="admin-row" key={item.id}>
      <div>{ "title" in item ? <><h2>{item.title}</h2><div className="row-meta">{dateLabel(item.updatedAt)} <Tags post={item} /></div></> : <h2>{item.name}</h2> }</div>
      <Link className="secondary" href={"/admin/" + kind + "/" + encodeURIComponent(item.id)}>編集 →</Link>
    </div>)}</div>
    {!loading && !error && filtered.length === 0 && <p className="notice">表示する項目はありません。</p>}
  </>;
}

