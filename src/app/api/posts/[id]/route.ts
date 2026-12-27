import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { postInclude } from "@/lib/posts";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const post = await prisma.post.findUnique({ where: { id }, include: postInclude });
    return post ? NextResponse.json(post) : NextResponse.json({ error: "記事が見つかりません" }, { status: 404 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "記事を取得できませんでした" }, { status: 500 });
  }
}

