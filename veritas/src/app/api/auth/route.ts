import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

/**
 * Minimal auth endpoint so sign-up-login has something real to call.
 * It validates input and sets a lightweight session cookie — it does NOT
 * hash/store passwords or manage real accounts. Before going to
 * production, replace this with a real auth provider (NextAuth.js,
 * Clerk, Auth0, Supabase Auth, etc.) — every other route reads the
 * user only via this cookie, so swapping the provider only touches this
 * file plus whichever routes want `request.cookies.get("veritas_session")`.
 */
const AuthSchema = z.object({
  mode: z.enum(["signin", "signup"]),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = AuthSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true, email: parsed.data.email });
  res.cookies.set("veritas_session", Buffer.from(parsed.data.email).toString("base64"), {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
