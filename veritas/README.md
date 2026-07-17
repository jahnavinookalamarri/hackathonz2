# Veritas — AI & ML-Powered News Bias & Transparency Platform

Ingests articles from multiple publishers, summarizes them with AI (never storing
or displaying the original content), scores each for **veracity** and **bias**,
and delivers a daily digest by **email and WhatsApp** — in **English or Telugu**.

## How the pieces fit together

```
Publisher RSS feeds  ──►  src/lib/rss.ts (poll)
                             │  (headline + short excerpt only, never full text)
                             ▼
                       src/lib/ai.ts (Claude: summarize, translate, veracity + bias score)
                             │  (only the AI's own output is kept)
                             ▼
                       src/lib/store.ts  ──►  data/articles.json
                             │
                             ▼
              /api/articles  ──►  ArticleFeedList / ArticleCard (web UI)
                             │
                             ▼
        /api/notify/digest  ──►  src/lib/notify.ts  ──►  Nodemailer (email) / Twilio (WhatsApp)
```

- **"New article notification"** is implemented as scheduled RSS polling
  (`scripts/run-ingest.ts`, default every 10 min — see `INGEST_CRON`), which is
  the one mechanism nearly every publisher already exposes with no special
  access needed. `POST /api/ingest` also accepts a real push webhook if a
  publisher offers one — same downstream pipeline either way.
- **Content policy**: `src/lib/rss.ts` only ever extracts a short excerpt for
  the AI to read; `src/lib/store.ts` only defines fields for headline +
  AI summary + scores. The publisher's original article text is never
  persisted, by construction — not just by convention.
- **Veracity scoring** is a confidence assessment ("verified" / "mixed" /
  "unverified" + a 0–100 score + plain-language reasoning), not a blunt
  true/false stamp — an excerpt alone can rarely fully confirm a claim, so the
  model is instructed to stay conservative. See the prompt in `src/lib/ai.ts`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the keys you have
npm run dev                  # app at http://localhost:3000
```

The app runs immediately with **demo articles** even with zero keys configured
(see `src/app/components/articleData.ts`), so you can see the full UI right away.

### Turn on real AI summarization + veracity/bias scoring
Set `ANTHROPIC_API_KEY` in `.env.local`. Without it, `src/lib/ai.ts` falls
back to a plain excerpt + a clearly-labeled "not configured" score, so the
app never fails, it just skips the AI step.

### Turn on live ingestion from publishers
```bash
npm run ingest   # polls every publisher in src/lib/publishers.ts on INGEST_CRON
```
Add/remove feeds in `src/lib/publishers.ts`. Any publisher's public RSS feed
works out of the box; wire a paid News API (NewsAPI, GNews) or a wire service
by adding an adapter next to `pollAllFeeds` in `src/lib/rss.ts`.

### Turn on the daily WhatsApp / email digest
1. **Email** — set `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS`
   (works with Gmail app passwords, SendGrid, Postmark, etc.)
2. **WhatsApp** — set `TWILIO_ACCOUNT_SID` / `TWILIO_AUTH_TOKEN` /
   `TWILIO_WHATSAPP_FROM` (Twilio's WhatsApp Business API sandbox or a
   verified sender)
3. Run the scheduler:
   ```bash
   npm run digest   # sends once a day on DIGEST_CRON (default 7am)
   ```
Users opt in and pick categories + language from **Settings** in the app,
which calls `POST /api/subscribe`.

## Project structure

```
src/app/
  layout.tsx, page.tsx, not-found.tsx        — root shell + feed page
  settings/page.tsx                          — digest preferences + feedback form
  sign-up-login/page.tsx                     — auth UI
  api/
    articles/route.ts                        — GET real (or demo) articles
    ingest/route.ts                          — POST: poll feeds → AI → store
    feedback/route.ts                        — POST/GET feedback
    subscribe/route.ts                       — POST digest preferences
    notify/digest/route.ts                   — POST: send today's digest
    auth/route.ts                            — minimal email/password stub
  components/                                — ArticleCard, ArticleFeedList,
                                                BreakingTicker, ComparisonDrawer,
                                                NewsFeedFilters, PublisherSidebar,
                                                AppLayout, Sidebar, Topbar, ui/*
src/lib/
  ai.ts        — Claude summarization + veracity/bias scoring
  rss.ts       — publisher feed polling
  notify.ts    — email (Nodemailer) + WhatsApp (Twilio) delivery
  store.ts     — JSON file store (swap for a real DB in production)
  publishers.ts, i18n.tsx, types.ts
scripts/
  run-ingest.ts, run-digest.ts               — standalone cron schedulers
```

## Before production

- Swap `src/lib/store.ts`'s JSON files for a real database (Postgres +
  Prisma/Drizzle, or Supabase) — every caller only depends on the exported
  function signatures.
- Swap `/api/auth` for a real provider (NextAuth.js, Clerk, Supabase Auth).
- Move `npm run ingest` / `npm run digest` to a managed scheduler (Vercel
  Cron, a small worker dyno, GitHub Actions) instead of a local long-running
  process.
- Rotate `INGEST_WEBHOOK_SECRET` and set it before exposing `/api/ingest` or
  `/api/notify/digest` publicly.
