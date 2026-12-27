"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { sendJson, useResource } from "@/app/_hooks/useResource";
import type { Category } from "@/lib/posts";

export default function CategoryForm({ id }: { id?: string }) {
  const router = useRouter();
  const { data, error: loadError } = useResource<Category[]>("/api/categories");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    const name = String(new FormData(e.currentTarget).get("name") ?? "");
    try {
      await sendJson("/api/admin/categories" + (id ? "/" + encodeURIComponent(id) : ""), id ? "PUT" : "POST", { name });
      router.push("/admin/categories"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "保存できませんでした"); setBusy(false); }
  }
  async function remove() {
    if (!id || !window.confirm("カテゴリを削除しますか？記事との関連も解除されます。")) return;
    setBusy(true);
    try { await sendJson("/api/admin/categories/" + encodeURIComponent(id), "DELETE"); router.push("/admin/categories"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "削除できませんでした"); setBusy(false); }
  }
  return <>
    <Link className="back" href="/admin/categories">← カテゴリ一覧へ</Link>
    <div className="eyebrow"><span className="line" /> CATEGORY</div><h1>{id ? "カテゴリを編集" : "カテゴリを追加"}</h1>
    <form className="panel form editor-form" onSubmit={save}>
      <label>カテゴリ名<input key={id + ":" + Boolean(data)} name="name" required maxLength={50}
        defaultValue={data?.find(c => c.id === id)?.name ?? ""} /></label>
      {(error || loadError) && <p className="error" role="alert">{error || loadError}</p>}
      <div className="actions"><button className="primary" disabled={busy}>保存する</button>
        {id && <button type="button" className="danger" disabled={busy} onClick={() => void remove()}>削除する</button>}</div>
    </form>
  </>;
}

