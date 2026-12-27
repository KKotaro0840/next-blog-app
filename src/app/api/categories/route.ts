import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.category.findMany({ orderBy: { name: "asc" } }));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "カテゴリ一覧を取得できませんでした" }, { status: 500 });
  }
}

