import { NextResponse } from "next/server";
import { authenticate, sameOrigin, setSession } from "@/lib/auth";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "許可されていません" }, { status: 403 });
  try {
    const body = await request.json() as { email?: unknown; password?: unknown };
    if (typeof body.password !== "string" || (body.email !== undefined && typeof body.email !== "string")) {
      return NextResponse.json({ error: "入力内容を確認してください" }, { status: 400 });
    }
    const result = await authenticate(typeof body.email === "string" ? body.email : "", body.password);
    if (!result) return NextResponse.json({ error: "ログイン情報を確認してください" }, { status: 401 });
    await setSession(result.token, result.maxAge);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "ログインできませんでした" }, { status: 500 });
  }
}

