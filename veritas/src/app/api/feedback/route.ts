import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { nanoid } from "nanoid";
import { saveFeedback, getFeedback } from "@/lib/store";

const FeedbackSchema = z.object({
  name: z.string().max(120).optional(),
  email: z.string().email().max(200).optional().or(z.literal("")),
  message: z.string().min(1).max(2000),
  rating: z.number().min(1).max(5).optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = FeedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  saveFeedback({
    id: nanoid(10),
    name: parsed.data.name,
    email: parsed.data.email || undefined,
    message: parsed.data.message,
    rating: parsed.data.rating,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}

// Simple admin-style listing (no auth gate here — add one before shipping this route publicly)
export async function GET() {
  return NextResponse.json({ feedback: getFeedback() });
}
