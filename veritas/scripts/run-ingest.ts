/**
 * Standalone ingestion scheduler. Run this as a long-lived process
 * (`npm run ingest`) alongside `npm run dev`/`npm start`, or point an
 * external scheduler (systemd timer, Vercel Cron, GitHub Actions cron) at
 * POST /api/ingest instead if you'd rather not run a second process.
 */
import cron from "node-cron";

const APP_URL = process.env.APP_URL || "http://localhost:3000";
const SCHEDULE = process.env.INGEST_CRON || "*/10 * * * *";

async function runIngest() {
  try {
    const res = await fetch(`${APP_URL}/api/ingest`, {
      method: "POST",
      headers: process.env.INGEST_WEBHOOK_SECRET
        ? { "x-veritas-secret": process.env.INGEST_WEBHOOK_SECRET }
        : {},
    });
    const data = await res.json();
    console.log(`[ingest] ${new Date().toISOString()} scanned=${data.scanned} stored=${data.stored}`);
  } catch (err) {
    console.error("[ingest] run failed:", (err as Error).message);
  }
}

console.log(`[ingest] scheduler starting — schedule "${SCHEDULE}", target ${APP_URL}`);
cron.schedule(SCHEDULE, runIngest);
runIngest(); // run once immediately on startup
