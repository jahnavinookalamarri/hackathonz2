import Parser from "rss-parser";
import { PUBLISHERS } from "./publishers";
import { getArticles } from "./store";

const parser = new Parser({
  timeout: 15000,
  headers: { "User-Agent": "VeritasNewsBot/1.0 (+https://veritas.news/bot)" },
});

export interface RawFeedItem {
  publisherId: string;
  publisherName: string;
  title: string;
  link: string;
  /** Only used transiently to feed the AI summarizer — never persisted. */
  rawExcerpt: string;
  publishedAt: string;
  imageUrl?: string;
}

/**
 * Polls every registered publisher's RSS feed and returns items that
 * haven't been ingested yet. This is the "new article notification"
 * mechanism — run on a schedule (see scripts/run-ingest.ts / INGEST_CRON)
 * to approximate near-real-time notifications without needing a private
 * webhook agreement with each publisher.
 *
 * `rawExcerpt` is the only publisher-sourced text that ever leaves this
 * file — it's passed straight into the AI summarizer in ai.ts and is never
 * written to the store. Only the AI's own output is persisted.
 */
export async function pollAllFeeds(): Promise<RawFeedItem[]> {
  const known = new Set(getArticles().map((a) => a.sourceUrl));
  const results: RawFeedItem[] = [];

  await Promise.all(
    PUBLISHERS.map(async (publisher) => {
      try {
        const feed = await parser.parseURL(publisher.feedUrl);
        for (const item of feed.items ?? []) {
          if (!item.link || known.has(item.link)) continue;
          results.push({
            publisherId: publisher.id,
            publisherName: publisher.name,
            title: item.title ?? "Untitled",
            link: item.link,
            rawExcerpt: (item.contentSnippet || item.content || "").slice(0, 2000),
            publishedAt: item.isoDate || new Date().toISOString(),
            imageUrl: extractImage(item),
          });
        }
      } catch (err) {
        // A single dead feed shouldn't take down ingestion for everyone else.
        console.error(`[ingest] failed to poll ${publisher.name}:`, (err as Error).message);
      }
    }),
  );

  return results;
}

function extractImage(item: Parser.Item & Record<string, unknown>): string | undefined {
  const mediaContent = item["media:content"] as { $?: { url?: string } } | undefined;
  const mediaThumb = item["media:thumbnail"] as { $?: { url?: string } } | undefined;
  return mediaContent?.$?.url || mediaThumb?.$?.url || undefined;
}
