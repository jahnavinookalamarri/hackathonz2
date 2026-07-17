"use client";

import { useState } from "react";
import { Article } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import AppImage from "./ui/AppImage";
import VeracityBadge from "./ui/VeracityBadge";
import BiasScoreBadge from "./ui/BiasScoreBadge";
import AppIcon from "./ui/AppIcon";
import ComparisonDrawer from "./ComparisonDrawer";

export default function ArticleCard({ article }: { article: Article }) {
  const { lang, t } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headline = lang === "te" ? article.headlineTe : article.headlineEn;
  const summary = lang === "te" ? article.summaryTe : article.summaryEn;
  const textClass = lang === "te" ? "font-telugu" : "font-display";

  return (
    <article className="rounded-xl border border-ink-100 bg-white shadow-card overflow-hidden flex flex-col">
      <div className="relative">
        <AppImage src={article.imageUrl} alt={headline} fill className="h-44 w-full" />
        {article.breaking && (
          <span className="absolute top-3 left-3 rounded-full bg-alert text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1">
            {t("breaking")}
          </span>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-ink-900/80 text-white text-[11px] font-mono px-2.5 py-1">
          {article.category}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between text-xs text-slate">
          <span className="font-medium text-ink-700">{article.publisherName}</span>
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleString(lang === "te" ? "te-IN" : "en-IN", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </time>
        </div>

        <h3 className={`${textClass} text-lg font-bold leading-snug text-ink-900`}>{headline}</h3>
        <p className={`${lang === "te" ? "font-telugu" : "font-body"} text-sm text-ink-700 leading-relaxed`}>
          {summary}
        </p>

        <div className="flex items-center justify-between gap-4 pt-2 border-t border-ink-100 mt-auto">
          <VeracityBadge veracity={article.veracity} compact />
          <BiasScoreBadge bias={article.bias} />
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setDrawerOpen(true)}
            className="text-xs font-semibold text-verified hover:underline inline-flex items-center gap-1"
          >
            {t("compare")}
            <AppIcon name="chevron-right" className="w-3 h-3" />
          </button>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate hover:text-ink-900 inline-flex items-center gap-1"
          >
            {t("readOriginal")}
          </a>
        </div>
      </div>

      <ComparisonDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} article={article} />
    </article>
  );
}
