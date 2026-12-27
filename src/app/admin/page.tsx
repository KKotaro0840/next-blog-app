import Link from "next/link";
export default function AdminHome() {
  return <>
    <div className="eyebrow"><span className="line" /> WORKSPACE</div><h1>管理ダッシュボード</h1>
    <p className="muted">記事とカテゴリを管理します。</p>
    <div className="dashboard-grid">
      <Link className="panel dashboard-card" href="/admin/posts"><span className="eyebrow">01 / POSTS</span><h2>記事管理 ↗</h2><p>記事の一覧、編集、削除</p></Link>
      <Link className="panel dashboard-card" href="/admin/categories"><span className="eyebrow">02 / CATEGORIES</span><h2>カテゴリ管理 ↗</h2><p>カテゴリの追加、変更、削除</p></Link>
      <Link className="panel dashboard-card" href="/admin/posts/new"><span className="eyebrow">CREATE</span><h2>新規記事を作成 ↗</h2></Link>
    </div>
  </>;
}

