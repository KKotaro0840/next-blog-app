# Fieldnotes

学習記録を記事とカテゴリで整理するブログアプリです。Next.js、TypeScript、Prisma、SQLite を使用しています。

## ローカルで起動する

Node.js 20.19 以上を用意し、展開した next-blog-app フォルダで以下を実行してください。

```bash
npm ci
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

ブラウザで http://localhost:3000 を開きます。開発モードの初期ログインパスワードは `blog-demo-2026` です。ログイン後に管理画面へ移動します。公開ネットワークに開発サーバーを公開しないでください。

SQLite のデータは prisma/dev.db に保存されます。seed はサンプル ID とカテゴリ名を基準に追加します。既存記事は上書きしません。データを消す場合は先に必要なバックアップを取ってください。

## 画面

- / 記事一覧、検索、カテゴリによる絞り込み
- /posts/[id] 記事詳細
- /about サイトと制作者の紹介
- /login ログイン
- /admin 管理ダッシュボード
- /admin/posts 記事一覧
- /admin/posts/new 記事作成
- /admin/posts/[id] 記事編集・削除
- /admin/categories カテゴリ一覧
- /admin/categories/new カテゴリ作成
- /admin/categories/[id] カテゴリ編集・削除

## API

公開 API は GET /api/posts、GET /api/posts/[id]、GET /api/categories です。管理 API は POST /api/admin/posts、PUT・DELETE /api/admin/posts/[id]、POST /api/admin/categories、PUT・DELETE /api/admin/categories/[id] です。管理 API はセッションを確認します。記事とカテゴリの関連は PostCategory に保存し、記事更新時には Prisma のネスト書き込みでまとめて更新します。

## 認証設定

開発時はローカル用のパスワード認証を利用できます。環境変数 ADMIN_PASSWORD と SESSION_SECRET を設定すると変更できます。本番ではこの二つの設定が必要です。SESSION_SECRET には十分長いランダムな値を指定してください。秘密情報を Git に登録しないでください。

Supabase Auth を使用する場合は .env.local に SUPABASE_URL、SUPABASE_ANON_KEY、ADMIN_EMAILS を設定します。ADMIN_EMAILS は管理を許可するメールアドレスをカンマ区切りで指定します。Supabase 側に対象ユーザーを作成してください。Supabase の接続は実際のプロジェクト設定で確認してください。セッションの期限が切れたら再ログインします。

本番公開前には HTTPS、環境変数、アクセス制限、ログインの試行回数制限、バックアップを設定してください。SQLite を使う場合は永続ディスクが必要です。

## 確認

```bash
npm run build
npm run lint
```

提出用 Word には実際のリポジトリ URL、出席番号、氏名を記入してください。画面を変更した場合は PC と iPhone 16 Plus 相当の 430×932 の画面を再撮影してください。

