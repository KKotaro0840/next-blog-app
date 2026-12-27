"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { sendJson, useResource } from "@/app/_hooks/useResource";
import type { Category, Post } from "@/lib/posts";

const covers = ["blue", "green", "purple", "orange"];
export default function PostForm({ id }: { id?: string }) {
  const router = useRouter();
  const { data: categories, error: categoryError } = useResource<Category[]>("/api/categories");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [cover, setCover] = useState("/covers/blue.svg");
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!id) return;
    let active = true;
    fetch("/api/posts/" + encodeURIComponent(id), { cache: "no-store" }).then(async res => {
      if (!res.ok) throw new Error("記事が見つかりません");
      const post = await res.json() as Post;
      if (!active) return;
      setTitle(post.title); setContent(post.content); setCover(post.coverImageURL);
      setSelected(post.categories.map(c => c.category.id));
    }).catch(e => { if (active) setError(e.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const result = await sendJson("/api/admin/posts" + (id ? "/" + encodeURIComponent(id) : ""), id ? "PUT" : "POST",
        { title, content, coverImageURL: cover, categoryIds: selected });
      router.push("/posts/" + encodeURIComponent(id ?? result.id!)); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "保存できませんでした"); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!id || !window.confirm("この記事を削除しますか？元に戻せません。")) return;
    setBusy(true); setError("");
    try { await sendJson("/api/admin/posts/" + encodeURIComponent(id), "DELETE"); router.push("/admin/posts"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "削除できませんでした"); setBusy(false); }
  }
  return <>
    <Link className="back" href="/admin/posts">← 記事一覧へ</Link>
    <div className="eyebrow"><span className="line" /> EDITOR</div><h1>{id ? "記事を編集" : "新規記事を作成"}</h1>
    {loading ? <p className="notice">読み込み中…</p> : <form className="panel form editor-form" onSubmit={save}>
      <label>タイトル<input required maxLength={120} value={title} onChange={e => setTitle(e.target.value)} /></label>
      <label>本文<textarea required rows={9} value={content} onChange={e => setContent(e.target.value)} /></label>
      <fieldset><legend>カテゴリ</legend>
        <div className="check-grid">{(categories ?? []).map(c => <label className="check" key={c.id}>
          <input type="checkbox" checked={selected.includes(c.id)} onChange={e => setSelected(old => e.target.checked ? [...old, c.id] : old.filter(x => x !== c.id))} />{c.name}
        </label>)}</div>
        {categoryError && <p className="error">{categoryError}</p>}
      </fieldset>
      <fieldset><legend>カバー画像</legend>
        <div className="cover-picker">{covers.map(color => <button type="button" key={color} aria-label={color + " を選択"} aria-pressed={cover === "/covers/" + color + ".svg"} onClick={() => setCover("/covers/" + color + ".svg")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={"/covers/" + color + ".svg"} alt="" />
        </button>)}</div>
        <label>画像 URL<input required value={cover} onChange={e => setCover(e.target.value)} /></label>
      </fieldset>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions"><button className="primary" disabled={busy}>保存する</button>
        {id && <button type="button" className="danger" disabled={busy} onClick={() => void remove()}>削除する</button>}</div>
    </form>}
  </>;
}

