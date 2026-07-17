import fs from "fs";
import path from "path";
import { Article, FeedbackEntry, Subscriber } from "./types";

/**
 * Minimal file-backed store so the app runs end-to-end with zero external
 * infra. It deliberately stores ONLY the fields defined in `Article`
 * (headline + AI summary + scores) — never the publisher's original body
 * text — so the "don't retain publisher content" requirement holds no
 * matter which storage backend is behind this module.
 *
 * For production, swap the read/write functions below for a real database
 * (Postgres via Prisma/Drizzle, Supabase, PlanetScale, etc.) — every caller
 * in the app only depends on the exported function signatures, not on the
 * file-based implementation.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const ARTICLES_FILE = path.join(DATA_DIR, "articles.json");
const FEEDBACK_FILE = path.join(DATA_DIR, "feedback.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson<T>(file: string, fallback: T): T {
  ensureDataDir();
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(file: string, data: T) {
  ensureDataDir();
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

// ── Articles ────────────────────────────────────────────────────────
export function getArticles(): Article[] {
  return readJson<Article[]>(ARTICLES_FILE, []);
}

export function saveArticle(article: Article) {
  const all = getArticles();
  if (all.some((a) => a.id === article.id)) return; // de-dupe
  all.unshift(article);
  writeJson(ARTICLES_FILE, all.slice(0, 500)); // cap history
}

export function getArticleById(id: string): Article | undefined {
  return getArticles().find((a) => a.id === id);
}

// ── Feedback ────────────────────────────────────────────────────────
export function getFeedback(): FeedbackEntry[] {
  return readJson<FeedbackEntry[]>(FEEDBACK_FILE, []);
}

export function saveFeedback(entry: FeedbackEntry) {
  const all = getFeedback();
  all.unshift(entry);
  writeJson(FEEDBACK_FILE, all);
}

// ── Subscribers (for daily WhatsApp / email digest) ────────────────
export function getSubscribers(): Subscriber[] {
  return readJson<Subscriber[]>(SUBSCRIBERS_FILE, []);
}

export function saveSubscriber(sub: Subscriber) {
  const all = getSubscribers();
  const existingIdx = all.findIndex(
    (s) => s.email === sub.email && s.whatsapp === sub.whatsapp,
  );
  if (existingIdx >= 0) all[existingIdx] = sub;
  else all.unshift(sub);
  writeJson(SUBSCRIBERS_FILE, all);
}
