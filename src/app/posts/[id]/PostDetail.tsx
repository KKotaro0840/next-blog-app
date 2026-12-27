"use client";
import Link from "next/link";
import { useResource } from "@/app/_hooks/useResource";
import { Cover, Tags, dateLabel } from "@/app/_components/ArticleCard";
import type { Post } from "@/lib/posts";

export default function PostDetail({ id }: { id: string }) {
  const { data: post, loading, error } = useResource<Post>("/api/posts/" + encodeURIComponent(id));
  return <main className="container reading">
    <Link href="/" className="back">← 記事一覧へ</Link>
    {loading && !post && <p className="notice">読み込み中…</p>}
    {error && <p className="notice">{error}</p>}
    {post && <article>
      <div className="eyebrow"><span className="line" /> STORY</div>
      <h1>{post.title}</h1>
      <div className="detail-meta"><time dateTime={post.createdAt}>{dateLabel(post.createdAt)}</time><Tags post={post} /></div>
      <Cover url={post.coverImageURL} title={post.title} className="detail-cover" />
      <div className="prose">{post.content}</div>
    </article>}
  </main>;
}

