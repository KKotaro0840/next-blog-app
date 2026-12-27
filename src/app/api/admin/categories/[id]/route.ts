import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  try {
    const body = await request.json() as { name?: unknown };
    if (typeof body.name !== "string" || !body.name.trim() || body.name.length > 50)
      return NextResponse.json({ error: "カテゴリ名は 1〜50 文字で入力してください" }, { status: 400 });
    return NextResponse.json(await prisma.category.update({ where: { id }, data: { name: body.name.trim() } }));
  } catch {
    return NextResponse.json({ error: "カテゴリを変更できませんでした" }, { status: 400 });
  }
}
export async function DELETE(request: Request, { params }: Context) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const { id } = await params;
  try {
    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "カテゴリを削除できませんでした" }, { status: 404 });
  }
}

