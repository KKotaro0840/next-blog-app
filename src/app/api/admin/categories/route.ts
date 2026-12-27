import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  try {
    const body = await request.json() as { name?: unknown };
    if (typeof body.name !== "string" || !body.name.trim() || body.name.length > 50)
      return NextResponse.json({ error: "カテゴリ名は 1〜50 文字で入力してください" }, { status: 400 });
    return NextResponse.json(await prisma.category.create({ data: { name: body.name.trim() } }), { status: 201 });
  } catch {
    return NextResponse.json({ error: "カテゴリを追加できませんでした。名前の重複も確認してください。" }, { status: 400 });
  }
}

