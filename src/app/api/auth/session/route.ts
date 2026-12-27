import { NextResponse } from "next/server";
import { isAuthenticated, usingSupabase } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ authenticated: await isAuthenticated(), usingSupabase }, { headers: { "Cache-Control": "no-store" } });
}

