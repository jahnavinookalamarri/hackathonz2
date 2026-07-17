import nodemailer from "nodemailer";
import twilio from "twilio";
import { Article, Language, Subscriber } from "./types";

function getMailTransport() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

function getTwilioClient() {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) return null;
  return twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

function pickHeadline(a: Article, lang: Language) {
  return lang === "te" ? a.headlineTe : a.headlineEn;
}
function pickSummary(a: Article, lang: Language) {
  return lang === "te" ? a.summaryTe : a.summaryEn;
}

function renderDigestHtml(articles: Article[], lang: Language) {
  const title = lang === "te" ? "మీ నేటి వెరిటాస్ డైజెస్ట్" : "Your Veritas Daily Digest";
  const rows = articles
    .map(
      (a) => `
      <tr><td style="padding:16px 0;border-bottom:1px solid #E4E6EB;">
        <div style="font:600 12px/1 'Helvetica',sans-serif;color:#0F766E;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px;">
          ${a.category} · ${a.publisherName} · veracity ${a.veracity.confidenceScore}%
        </div>
        <div style="font:700 18px/1.3 Georgia,serif;color:#101828;margin-bottom:6px;">${pickHeadline(a, lang)}</div>
        <div style="font:400 14px/1.5 'Helvetica',sans-serif;color:#232B3D;">${pickSummary(a, lang)}</div>
      </td></tr>`,
    )
    .join("");
  return `<html><body style="background:#F7F5F0;padding:24px;font-family:Helvetica,sans-serif;">
    <h1 style="font:700 22px Georgia,serif;color:#101828;">${title}</h1>
    <table width="100%" cellspacing="0" cellpadding="0">${rows}</table>
    <p style="font-size:12px;color:#64748B;margin-top:24px;">Veritas summarizes publisher reporting with AI — it never republishes full articles.</p>
  </body></html>`;
}

function renderDigestWhatsAppText(articles: Article[], lang: Language) {
  const title = lang === "te" ? "*మీ నేటి వెరిటాస్ డైజెస్ట్*" : "*Your Veritas Daily Digest*";
  const lines = articles
    .slice(0, 8)
    .map(
      (a, i) =>
        `${i + 1}. *${pickHeadline(a, lang)}*\n${pickSummary(a, lang)}\n_${a.publisherName} · veracity ${a.veracity.confidenceScore}%_`,
    )
    .join("\n\n");
  return `${title}\n\n${lines}`;
}

/** Sends today's digest to a single subscriber over whichever channel(s) they set up. */
export async function sendDigestToSubscriber(subscriber: Subscriber, articles: Article[]) {
  const relevant = subscriber.categories.length
    ? articles.filter((a) => subscriber.categories.includes(a.category))
    : articles;
  if (!relevant.length) return { email: "skipped-empty", whatsapp: "skipped-empty" };

  const results = { email: "not-configured", whatsapp: "not-configured" };

  if (subscriber.email) {
    const mailer = getMailTransport();
    if (mailer) {
      await mailer.sendMail({
        from: process.env.DIGEST_FROM_EMAIL,
        to: subscriber.email,
        subject:
          subscriber.language === "te"
            ? "మీ నేటి వెరిటాస్ వార్తా సారాంశం"
            : "Your Veritas news digest for today",
        html: renderDigestHtml(relevant, subscriber.language),
      });
      results.email = "sent";
    }
  }

  if (subscriber.whatsapp) {
    const client = getTwilioClient();
    if (client && process.env.TWILIO_WHATSAPP_FROM) {
      await client.messages.create({
        from: process.env.TWILIO_WHATSAPP_FROM,
        to: `whatsapp:${subscriber.whatsapp}`,
        body: renderDigestWhatsAppText(relevant, subscriber.language),
      });
      results.whatsapp = "sent";
    }
  }

  return results;
}

export async function sendDailyDigest(subscribers: Subscriber[], articles: Article[]) {
  const todayCutoff = Date.now() - 24 * 60 * 60 * 1000;
  const todays = articles.filter((a) => new Date(a.ingestedAt).getTime() >= todayCutoff);
  const summary = { total: subscribers.length, sent: 0, skipped: 0 };

  for (const sub of subscribers) {
    const res = await sendDigestToSubscriber(sub, todays);
    if (res.email === "sent" || res.whatsapp === "sent") summary.sent += 1;
    else summary.skipped += 1;
  }
  return summary;
}
