/**
 * Standalone daily-digest scheduler. Run as a long-lived process
 * (`npm run digest`), or point an external scheduler at
 * POST /api/notify/digest instead.
 */
import cron from "node-cron";

const APP_URL = process.env.APP_URL || "http://localhost:3000";
const SCHEDULE = process.env.DIGEST_CRON || "0 7 * * *"; // 7am daily by default

async function runDigest() {
  try {
    const res = await fetch(`${APP_URL}/api/notify/digest`, {
      method: "POST",
      headers: process.env.INGEST_WEBHOOK_SECRET
        ? { "x-veritas-secret": process.env.INGEST_WEBHOOK_SECRET }
        : {},
    });
    const data = await res.json();
    console.log(`[digest] ${new Date().toISOString()} sent=${data.sent} skipped=${data.skipped}`);
  } catch (err) {
    console.error("[digest] run failed:", (err as Error).message);
  }
}

console.log(`[digest] scheduler starting — schedule "${SCHEDULE}", target ${APP_URL}`);
cron.schedule(SCHEDULE, runDigest);
