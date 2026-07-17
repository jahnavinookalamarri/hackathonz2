import { NextRequest, NextResponse } from "next/server";
import { getSubscribers, getArticles } from "@/lib/store";
import { sendDailyDigest } from "@/lib/notify";
import { DEMO_ARTICLES } from "@/app/components/articleData";

/**
 * Triggers the daily digest send. Call this from a scheduler
 * (scripts/run-digest.ts on DIGEST_CRON, or an external cron / Vercel Cron
 * hitting this route) once a day. It reads today's AI-summarized articles
 * and sends each subscriber their digest over whichever channel(s)
 * (email / WhatsApp) they configured in Settings.
 */
export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-veritas-secret");
  if (process.env.INGEST_WEBHOOK_SECRET && secret !== process.env.INGEST_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const subscribers = getSubscribers();
  const articles = getArticles();
  const source = articles.length > 0 ? articles : DEMO_ARTICLES;

  const summary = await sendDailyDigest(subscribers, source);
  return NextResponse.json(summary);
}

export async function GET(req: NextRequest) {
  return POST(req);
}
