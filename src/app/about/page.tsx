import Link from "next/link";
export default function About() {
  return <main className="container reading">
    <div className="eyebrow"><span className="line" /> ABOUT FIELDNOTES</div>
    <h1>このサイトについて</h1>
    <div className="panel"><h2>Fieldnotes とは</h2>
      <p>プログラミングの学習記録や、制作の中で得た気づきを整理するためのブログです。記事をカテゴリごとに読み返せます。</p>
      <h2>制作者プロフィール</h2>
      <p>Next.js と TypeScript を学びながら、記事の管理と読みやすい画面づくりに取り組んでいます。</p>
    </div>
    <Link className="back" href="/">← 記事一覧へ</Link>
  </main>;
}

