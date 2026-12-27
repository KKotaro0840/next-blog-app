import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { categoriesExist, parsePost } from "@/lib/posts";
type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  try {
    const body = parsePost(await request.json());
    if (!body || !(await categoriesExist(body.categoryIds)))
      return NextResponse.json({ error: "入力内容とカテゴリを確認してください" }, { status: 400 });
    const { categoryIds, ...data } = body;
    return NextResponse.json(await prisma.post.update({
      where: { id }, data: { ...data, categories: { deleteMany: {}, create: categoryIds.map(categoryId => ({ categoryId })) } },
    }));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "記事を変更できませんでした" }, { status: 500 });
  }
}
export async function DELETE(request: Request, { params }: Context) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  try {
    const post = await prisma.post.delete({ where: { id } });
    return NextResponse.json({ msg: "「" + post.title + "」を削除しました。" });
  } catch {
    return NextResponse.json({ error: "記事を削除できませんでした" }, { status: 500 });
  }
}

