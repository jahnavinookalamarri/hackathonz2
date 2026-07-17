"use client";

import { useState } from "react";
import AppLayout from "../components/AppLayout";
import { useI18n } from "@/lib/i18n";
import Toggle from "../components/ui/Toggle";
import AppIcon from "../components/ui/AppIcon";

const CATEGORIES = ["Politics", "Business", "Technology", "Sports", "World", "Health", "Science", "Entertainment"];

export default function SettingsPage() {
  const { t, lang, setLang } = useI18n();

  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [digestStatus, setDigestStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const [feedbackName, setFeedbackName] = useState("");
  const [feedbackEmail, setFeedbackEmail] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  function toggleCategory(cat: string) {
    setCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }

  async function saveDigestPrefs(e: React.FormEvent) {
    e.preventDefault();
    setDigestStatus("saving");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, whatsapp, language: lang, categories }),
      });
      setDigestStatus(res.ok ? "saved" : "error");
    } catch {
      setDigestStatus("error");
    }
  }

  async function submitFeedback(e: React.FormEvent) {
    e.preventDefault();
    setFeedbackStatus("saving");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: feedbackName, email: feedbackEmail, message: feedbackMessage }),
      });
      if (res.ok) {
        setFeedbackStatus("saved");
        setFeedbackMessage("");
      } else {
        setFeedbackStatus("error");
      }
    } catch {
      setFeedbackStatus("error");
    }
  }

  return (
    <AppLayout showPublisherSidebar={false}>
      <div className="max-w-2xl mx-auto flex flex-col gap-10">
        <section>
          <h1 className="font-display text-2xl font-bold text-ink-900 mb-1">{t("settings")}</h1>
          <p className="text-sm text-slate">{t("tagline")}</p>
        </section>

        <section className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-ink-900">{t("subscribeDigest")}</h2>
            <Toggle checked={lang === "te"} onChange={(c) => setLang(c ? "te" : "en")} onLabel="తె" offLabel="EN" />
          </div>

          <form onSubmit={saveDigestPrefs} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-ink-700 inline-flex items-center gap-1.5">
                <AppIcon name="mail" className="w-4 h-4" /> {t("email")}
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span className="text-ink-700 inline-flex items-center gap-1.5">
                <AppIcon name="whatsapp" className="w-4 h-4" /> {t("whatsapp")}
              </span>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91XXXXXXXXXX"
                className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
              />
            </label>

            <div>
              <span className="text-sm text-ink-700">{t("category")}</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`text-xs rounded-full px-3 py-1.5 border ${
                      categories.includes(cat)
                        ? "bg-ink-900 text-white border-ink-900"
                        : "bg-white text-ink-700 border-ink-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={digestStatus === "saving"}
              className="mt-2 text-sm font-semibold text-white bg-verified rounded-lg px-4 py-2 w-fit hover:opacity-90 disabled:opacity-60"
            >
              {t("save")}
            </button>
            {digestStatus === "saved" && (
              <p className="text-xs text-verified">Saved — you'll get the next daily digest.</p>
            )}
            {digestStatus === "error" && (
              <p className="text-xs text-alert">Something went wrong — please try again.</p>
            )}
          </form>
        </section>

        <section id="feedback" className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
          <h2 className="font-semibold text-ink-900 mb-1">{t("feedback")}</h2>
          <p className="text-sm text-slate mb-4">{t("feedbackPrompt")}</p>

          <form onSubmit={submitFeedback} className="flex flex-col gap-3">
            <input
              value={feedbackName}
              onChange={(e) => setFeedbackName(e.target.value)}
              placeholder={t("feedbackName")}
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
            />
            <input
              type="email"
              value={feedbackEmail}
              onChange={(e) => setFeedbackEmail(e.target.value)}
              placeholder={`${t("email")} (optional)`}
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm"
            />
            <textarea
              value={feedbackMessage}
              onChange={(e) => setFeedbackMessage(e.target.value)}
              placeholder={t("feedbackMessage")}
              required
              rows={4}
              className="rounded-lg border border-ink-100 px-3 py-2 text-sm resize-none"
            />
            <button
              type="submit"
              disabled={feedbackStatus === "saving"}
              className="text-sm font-semibold text-white bg-ink-900 rounded-lg px-4 py-2 w-fit hover:bg-ink-700 disabled:opacity-60"
            >
              {t("submit")}
            </button>
            {feedbackStatus === "saved" && <p className="text-xs text-verified">{t("thankYou")}</p>}
            {feedbackStatus === "error" && (
              <p className="text-xs text-alert">Something went wrong — please try again.</p>
            )}
          </form>
        </section>
      </div>
    </AppLayout>
  );
}
