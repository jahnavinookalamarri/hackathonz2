import { Publisher } from "./types";

/**
 * Publisher/feed registry. This is the ingestion source list — swap or extend
 * freely. RSS is used here because it's the one "new article notification"
 * mechanism nearly every publisher already exposes publicly, with no special
 * partnership needed. If a publisher offers a real push webhook or a paid
 * news API (e.g. NewsAPI, GNews, a wire service), point feedUrl-equivalent
 * config at that instead — src/lib/rss.ts and src/app/api/ingest/route.ts
 * are the only two files that would need a new adapter.
 */
export const PUBLISHERS: Publisher[] = [
  {
    id: "bbc-world",
    name: "BBC News — World",
    feedUrl: "https://feeds.bbci.co.uk/news/world/rss.xml",
    homepage: "https://www.bbc.com/news/world",
    credibilityScore: 84,
  },
  {
    id: "reuters-world",
    name: "Reuters — World",
    feedUrl: "https://www.reutersagency.com/feed/?best-topics=world",
    homepage: "https://www.reuters.com",
    credibilityScore: 90,
  },
  {
    id: "the-hindu",
    name: "The Hindu",
    feedUrl: "https://www.thehindu.com/news/national/andhra-pradesh/feeder/default.rss",
    homepage: "https://www.thehindu.com",
    credibilityScore: 82,
  },
  {
    id: "eenadu",
    name: "Eenadu",
    feedUrl: "https://www.eenadu.net/rss/andhra-pradesh",
    homepage: "https://www.eenadu.net",
    credibilityScore: 68,
  },
  {
    id: "ndtv-india",
    name: "NDTV — India",
    feedUrl: "https://feeds.feedburner.com/ndtvnews-india-news",
    homepage: "https://www.ndtv.com",
    credibilityScore: 74,
  },
];

export function getPublisher(id: string): Publisher | undefined {
  return PUBLISHERS.find((p) => p.id === id);
}
