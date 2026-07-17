"use client";

import { Article } from "@/lib/types";
import { useI18n } from "@/lib/i18n";

export default function BreakingTicker({ articles }: { articles: Article[] }) {
  const { lang, t } = useI18n();
  const breaking = articles.filter((a) => a.breaking);
  if (!breaking.length) return null;

  const headlines = breaking.map((a) => (lang === "te" ? a.headlineTe : a.headlineEn));

  return (
    <div className="bg-ink-900 text-white overflow-hidden flex items-center h-10">
      <span className="bg-alert px-3 h-full flex items-center text-xs font-bold uppercase tracking-wide shrink-0">
        {t("breaking")}
      </span>
      <div className="relative flex-1 overflow-hidden h-full flex items-center">
        <div className="whitespace-nowrap animate-ticker text-sm font-medium">
          {headlines.map((h, i) => (
            <span key={i} className="mx-8">
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
