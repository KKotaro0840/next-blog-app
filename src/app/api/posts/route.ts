import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { postInclude } from "@/lib/posts";

export async function GET() {
  try {
    return NextResponse.json(await prisma.post.findMany({ include: postInclude, orderBy: { createdAt: "desc" } }));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "記事一覧を取得できませんでした" }, { status: 500 });
  }
}

