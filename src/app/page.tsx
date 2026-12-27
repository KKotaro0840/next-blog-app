"use client";
import { useMemo, useState } from "react";
import ArticleCard from "@/app/_components/ArticleCard";
import { useResource } from "@/app/_hooks/useResource";
import type { Post, Category } from "@/lib/posts";

export default function Home() {
  const { data: posts, error, loading, reload } = useResource<Post[]>("/api/posts");
  const { data: categories } = useResource<Category[]>("/api/categories");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => (posts ?? []).filter(post =>
    (!category || post.categories.some(c => c.category.id === category)) &&
    (!query || (post.title + post.content).toLowerCase().includes(query.toLowerCase()))
  ), [posts, category, query]);
  const isFeatured = !category && !query && filtered.length > 0;
  return <main className="container home">
    <div className="intro"><div className="eyebrow"><span className="line" /> FIELDNOTES JOURNAL</div>
      <h1>学びの記録を、<br className="mobile-break" />ひとつずつ。</h1>
      <p>開発の気づき、デザインの工夫、日々の学習を届けるブログ。</p>
    </div>
    {loading && !posts && <p className="notice">記事を読み込んでいます…</p>}
    {error && <div className="notice">{error} <button onClick={() => void reload()}>再試行</button></div>}
    {isFeatured && <ArticleCard post={filtered[0]} featured />}
    <section className="story-section">
      <div className="section-head"><div><div className="eyebrow">STORIES</div><h2>記事一覧</h2></div>
        <span className="count">{filtered.length} 件</span></div>
      <div className="filters">
        <label className="search-label"><span className="sr-only">記事を検索</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="記事を検索…" /></label>
        <label><span className="sr-only">カテゴリで絞り込む</span><select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">すべてのカテゴリ</option>
          {(categories ?? []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select></label>
      </div>
      <div className="article-grid">{(isFeatured ? filtered.slice(1) : filtered).map(post => <ArticleCard key={post.id} post={post} />)}</div>
      {!loading && !error && filtered.length === 0 && <p className="notice">条件に合う記事はありません。</p>}
    </section>
  </main>;
}

