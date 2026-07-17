"use client";

import { Article } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import Modal from "./ui/Modal";
import VeracityBadge from "./ui/VeracityBadge";
import BiasScoreBadge from "./ui/BiasScoreBadge";

export default function ComparisonDrawer({
  open,
  onClose,
  article,
}: {
  open: boolean;
  onClose: () => void;
  article: Article;
}) {
  const { lang, t } = useI18n();
  const headline = lang === "te" ? article.headlineTe : article.headlineEn;

  return (
    <Modal open={open} onClose={onClose} title={t("compare")}>
      <div className="flex flex-col gap-5">
        <h3 className="font-display text-lg font-bold text-ink-900">{headline}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg bg-paper p-3 border border-ink-100">
            <div className="text-xs font-semibold text-ink-400 mb-2 uppercase tracking-wide">
              {t("veracity")}
            </div>
            <VeracityBadge veracity={article.veracity} />
            <p className="text-xs text-ink-700 mt-2 leading-relaxed">{article.veracity.reasoning}</p>
            {typeof article.veracity.corroboratingSources === "number" && (
              <p className="text-xs text-slate mt-1">
                {article.veracity.corroboratingSources} corroborating source(s) identified
              </p>
            )}
          </div>

          <div className="rounded-lg bg-paper p-3 border border-ink-100">
            <div className="text-xs font-semibold text-ink-400 mb-2 uppercase tracking-wide">
              {t("bias")}
            </div>
            <BiasScoreBadge bias={article.bias} />
            <p className="text-xs text-ink-700 mt-2 leading-relaxed">{article.bias.notes}</p>
          </div>
        </div>

        <div className="rounded-lg border border-ink-100 p-3 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-ink-400 uppercase tracking-wide">
              {t("publisher")}
            </div>
            <div className="text-sm font-medium text-ink-900">{article.publisherName}</div>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-verified hover:underline"
          >
            {t("readOriginal")}
          </a>
        </div>

        <p className="text-[11px] text-slate leading-relaxed">
          Veritas shows an AI-generated summary and analysis only. We do not store or reproduce
          the publisher&apos;s original article text.
        </p>
      </div>
    </Modal>
  );
}
