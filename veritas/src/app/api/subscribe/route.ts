import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { saveSubscriber } from "@/lib/store";

const SubscribeSchema = z
  .object({
    email: z.string().email().optional().or(z.literal("")),
    whatsapp: z.string().min(8).max(20).optional().or(z.literal("")),
    language: z.enum(["en", "te"]),
    categories: z.array(z.string()).default([]),
  })
  .refine((d) => d.email || d.whatsapp, {
    message: "Provide at least an email or a WhatsApp number",
  });

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  saveSubscriber({
    id: nanoid(10),
    email: parsed.data.email || undefined,
    whatsapp: parsed.data.whatsapp || undefined,
    language: parsed.data.language,
    categories: parsed.data.categories,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
