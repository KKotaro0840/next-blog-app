import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  const categories = ["開発ノート", "デザイン", "TypeScript", "学習記録"];
  const posts = [
    ["小さな画面から考える UI デザイン", "画面の幅が変わっても読みやすい設計を考えました。余白と文字サイズを調整し、操作の順番を整理しています。", [1, 0], "blue"],
    ["Next.js でブログを作る", "App Router を使い、記事の表示と管理画面を分けて実装しました。API を通してデータを取得します。", [0, 2], "green"],
    ["TypeScript の型を整理する", "記事とカテゴリの型を整理すると、画面と API の間でデータの形を確認しやすくなります。", [2, 3], "purple"],
    ["開発の振り返り", "カテゴリと記事の関係を Prisma で扱いました。次は入力チェックとテストを改善したいです。", [3, 0], "orange"],
  ];
  for (const name of categories) await db.category.upsert({ where: { name }, update: {}, create: { name } });
  const cats = await Promise.all(categories.map(name => db.category.findUniqueOrThrow({ where: { name } })));
  for (const [index, [title, content, ids, color]] of posts.entries()) {
    const id = "sample-post-" + (index + 1);
    await db.post.upsert({
      where: { id },
      update: {},
      create: { id, title, content, coverImageURL: "/covers/" + color + ".svg",
        categories: { create: ids.map(i => ({ categoryId: cats[i].id })) } },
    });
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.$disconnect());


