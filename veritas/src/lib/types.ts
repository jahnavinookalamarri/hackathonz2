export type Language = "en" | "te";

export type VeracityLabel = "verified" | "mixed" | "unverified";

export type BiasLeaning = "left" | "center-left" | "center" | "center-right" | "right";

export interface VeracityResult {
  label: VeracityLabel;
  /** 0-100 confidence that the summarized claims are accurate */
  confidenceScore: number;
  /** short plain-language reasoning, never the source's original wording */
  reasoning: string;
  /** number of independent sources that corroborate the core claim, if known */
  corroboratingSources?: number;
}

export interface BiasResult {
  leaning: BiasLeaning;
  /** 0 (strongly left) to 100 (strongly right), 50 = center */
  score: number;
  notes: string;
}

export interface Publisher {
  id: string;
  name: string;
  feedUrl: string;
  homepage: string;
  /** editorial-leaning + historical-accuracy baseline, shown on PublisherSidebar */
  credibilityScore: number; // 0-100
  logo?: string;
}

export interface Article {
  id: string;
  publisherId: string;
  publisherName: string;
  sourceUrl: string;
  originalTitle: string;
  /** AI-generated only — never the publisher's original body text */
  summaryEn: string;
  summaryTe: string;
  headlineEn: string;
  headlineTe: string;
  category: string;
  imageUrl?: string;
  publishedAt: string;
  ingestedAt: string;
  veracity: VeracityResult;
  bias: BiasResult;
  breaking?: boolean;
}

export interface FeedbackEntry {
  id: string;
  name?: string;
  email?: string;
  message: string;
  rating?: number;
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email?: string;
  whatsapp?: string;
  language: Language;
  categories: string[];
  createdAt: string;
}
