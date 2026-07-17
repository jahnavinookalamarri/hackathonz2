import { NextRequest, NextResponse } from "next/server";
import { pollAllFeeds } from "@/lib/rss";
import { buildArticle } from "@/lib/ai";
import { saveArticle } from "@/lib/store";

/**
 * Notification/ingestion endpoint. Two ways to trigger it:
 *  1. A scheduler (scripts/run-ingest.ts, or an external cron / Vercel Cron)
 *     calls this on INGEST_CRON to poll all publisher RSS feeds.
 *  2. A publisher with real push-webhook support can POST directly here
 *     with `x-veritas-secret: INGEST_WEBHOOK_SECRET` instead of waiting
 *     for the next poll — same pipeline either way.
 *
 * For every new item: fetch a short excerpt only (never the full body),
 * run it through the AI summarizer/veracity/bias pipeline, and persist
 * ONLY the AI's output. The publisher's original text is discarded after
 * this request completes.
 */
export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-veritas-secret");
  if (process.env.INGEST_WEBHOOK_SECRET && secret !== process.env.INGEST_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const newItems = await pollAllFeeds();
  let stored = 0;

  for (const item of newItems) {
    try {
      const article = await buildArticle(item);
      saveArticle(article);
      stored += 1;
    } catch (err) {
      console.error("[ingest] failed to process item:", item.link, (err as Error).message);
    }
  }

  return NextResponse.json({ scanned: newItems.length, stored });
}

// Allow triggering a manual poll from a browser during development.
export async function GET(req: NextRequest) {
  return POST(req);
}
