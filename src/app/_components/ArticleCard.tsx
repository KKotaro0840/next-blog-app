"use client";
import Link from "next/link";
import type { Post } from "@/lib/posts";

export function dateLabel(value: string) {
  return new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Tokyo" }).format(new Date(value));
}
export function Tags({ post }: { post: Post }) {
  return <div className="tags">{post.categories.map(({ category }) =>
    <span className="tag" key={category.id}>{category.name}</span>)}</div>;
}
export function Cover({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  return <div className={"cover " + className}>
    {/* Covers may be supplied as arbitrary HTTP URLs by the editor. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={url} alt={title + " のカバー"} />
  </div>;
}
export default function ArticleCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return <article className={featured ? "feature-card" : "article-card"}>
    <Link href={"/posts/" + encodeURIComponent(post.id)} className="card-link">
      <Cover url={post.coverImageURL} title={post.title} />
      <div className="card-body">
        {featured && <div className="eyebrow"><span className="line" /> FEATURED STORY</div>}
        <Tags post={post} />
        <h2>{post.title}</h2>
        {featured && <p className="excerpt">{post.content}</p>}
        <div className="card-meta"><time dateTime={post.createdAt}>{dateLabel(post.createdAt)}</time><span className="arrow" aria-hidden="true">↗</span></div>
      </div>
    </Link>
  </article>;
}

