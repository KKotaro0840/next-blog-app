import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "fieldnotes_session";
const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
const supabaseKey = process.env.SUPABASE_ANON_KEY;
export const usingSupabase = Boolean(supabaseUrl && supabaseKey);
const allowedEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);

function secret() {
  return process.env.SESSION_SECRET || (process.env.NODE_ENV !== "production" ? "local-development-only-fieldnotes-secret" : "");
}
function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}
function validLocalToken(token: string) {
  if (!secret()) return false;
  const [expires, sig, extra] = token.split(".");
  if (!expires || !sig || extra || !Number.isFinite(Number(expires)) || Number(expires) < Date.now()) return false;
  const actual = Buffer.from(sig);
  const expected = Buffer.from(signature(expires));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export async function authenticate(email: string, password: string) {
  if (usingSupabase && supabaseUrl && supabaseKey) {
    if (!allowedEmails.includes(email.toLowerCase())) return null;
    const res = await fetch(supabaseUrl + "/auth/v1/token?grant_type=password", {
      method: "POST", headers: { apikey: supabaseKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }), cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json() as { access_token?: string; expires_in?: number };
    return data.access_token ? { token: data.access_token, maxAge: data.expires_in ?? 3600 } : null;
  }
  const expected = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV !== "production" ? "blog-demo-2026" : "");
  if (!expected || !secret()) return null;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const expires = String(Date.now() + 3600000);
  return { token: expires + "." + signature(expires), maxAge: 3600 };
}
export async function isAuthenticated() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  if (!usingSupabase) return validLocalToken(token);
  try {
    const res = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: supabaseKey!, Authorization: "Bearer " + token }, cache: "no-store",
    });
    if (!res.ok) return false;
    const user = await res.json() as { email?: string };
    return Boolean(user.email && allowedEmails.includes(user.email.toLowerCase()));
  } catch { return false; }
}
export async function setSession(token: string, maxAge: number) {
  (await cookies()).set(cookieName, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE !== "false",
    path: "/", maxAge,
  });
}
export async function clearSession() {
  (await cookies()).delete(cookieName);
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}

