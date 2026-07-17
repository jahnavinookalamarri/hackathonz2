import Anthropic from "@anthropic-ai/sdk";
import { nanoid } from "nanoid";
import { Article, BiasResult, VeracityResult } from "./types";
import { RawFeedItem } from "./rss";
import { getPublisher } from "./publishers";

const MODEL = "claude-sonnet-4-6";

function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

interface AiOutput {
  headlineEn: string;
  headlineTe: string;
  summaryEn: string;
  summaryTe: string;
  category: string;
  veracity: VeracityResult;
  bias: BiasResult;
}

const SYSTEM_PROMPT = `You are Veritas, a news-desk analyst for a bias & transparency platform.
You receive only a headline + short excerpt from a publisher (never the full article).
Your job:
1. Write a neutral, factual 2-3 sentence summary in your OWN words — never copy phrasing from the excerpt.
2. Translate the headline and summary into natural Telugu.
3. Classify a category (Politics, Business, Technology, Sports, World, Health, Science, Entertainment, Other).
4. Give a veracity assessment: based ONLY on internal consistency, specificity, and whether claims sound
   like verifiable reporting vs. speculation/rumor, output a label ("verified" | "mixed" | "unverified"),
   a 0-100 confidence score, and a short plain-language reason. Be conservative — an excerpt alone can
   rarely fully "verify" a claim, so reserve "verified" for clearly sourced, specific factual reporting,
   and use "mixed" or "unverified" whenever there's real uncertainty.
5. Give a bias assessment of the framing/tone (not the underlying facts): a leaning
   ("left"|"center-left"|"center"|"center-right"|"right"), a 0-100 score (50=center), and a short note.

Respond ONLY with strict JSON, no markdown fences, matching exactly:
{
  "headlineEn": string, "headlineTe": string,
  "summaryEn": string, "summaryTe": string,
  "category": string,
  "veracity": { "label": string, "confidenceScore": number, "reasoning": string },
  "bias": { "leaning": string, "score": number, "notes": string }
}`;

export async function analyzeAndSummarize(item: RawFeedItem): Promise<AiOutput> {
  const client = getClient();
  if (!client) return fallbackAnalysis(item);

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 900,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Publisher: ${item.publisherName}\nHeadline: ${item.title}\nExcerpt: ${item.rawExcerpt}`,
        },
      ],
    });
    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") return fallbackAnalysis(item);
    const parsed = JSON.parse(textBlock.text.trim());
    return parsed as AiOutput;
  } catch (err) {
    console.error("[ai] analysis failed, using fallback:", (err as Error).message);
    return fallbackAnalysis(item);
  }
}

/** Used when ANTHROPIC_API_KEY isn't configured yet, so the app still runs end-to-end. */
function fallbackAnalysis(item: RawFeedItem): AiOutput {
  return {
    headlineEn: item.title,
    headlineTe: item.title,
    summaryEn: `${item.rawExcerpt.slice(0, 220) || "Summary unavailable"}… (set ANTHROPIC_API_KEY to enable real AI summarization)`,
    summaryTe: "AI సారాంశం అందుబాటులో లేదు — దయచేసి ANTHROPIC_API_KEY సెట్ చేయండి.",
    category: "Other",
    veracity: {
      label: "unverified",
      confidenceScore: 0,
      reasoning: "AI verification is not configured (no ANTHROPIC_API_KEY).",
    },
    bias: { leaning: "center", score: 50, notes: "Bias analysis not configured." },
  };
}

export async function buildArticle(item: RawFeedItem): Promise<Article> {
  const ai = await analyzeAndSummarize(item);
  const publisher = getPublisher(item.publisherId);
  return {
    id: nanoid(10),
    publisherId: item.publisherId,
    publisherName: item.publisherName,
    sourceUrl: item.link,
    originalTitle: item.title,
    headlineEn: ai.headlineEn,
    headlineTe: ai.headlineTe,
    summaryEn: ai.summaryEn,
    summaryTe: ai.summaryTe,
    category: ai.category,
    imageUrl: item.imageUrl,
    publishedAt: item.publishedAt,
    ingestedAt: new Date().toISOString(),
    veracity: ai.veracity,
    bias: ai.bias,
    breaking: isRecent(item.publishedAt) && (publisher?.credibilityScore ?? 0) >= 75,
  };
}

function isRecent(iso: string): boolean {
  const diffMs = Date.now() - new Date(iso).getTime();
  return diffMs >= 0 && diffMs < 45 * 60 * 1000; // published within last 45 min
}
