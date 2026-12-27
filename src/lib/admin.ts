import { NextResponse } from "next/server";
import { isAuthenticated, sameOrigin } from "@/lib/auth";

export async function requireAdmin(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "許可されていないリクエストです" }, { status: 403 });
  if (!(await isAuthenticated())) return NextResponse.json({ error: "ログインしてください" }, { status: 401 });
  return null;
}

