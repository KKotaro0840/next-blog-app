import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { categoriesExist, parsePost } from "@/lib/posts";

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const body = parsePost(await request.json());
    if (!body || !(await categoriesExist(body.categoryIds)))
      return NextResponse.json({ error: "入力内容とカテゴリを確認してください" }, { status: 400 });
    const { categoryIds, ...data } = body;
    return NextResponse.json(await prisma.post.create({
      data: { ...data, categories: { create: categoryIds.map(categoryId => ({ categoryId })) } },
    }), { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "記事を追加できませんでした" }, { status: 500 });
  }
}

