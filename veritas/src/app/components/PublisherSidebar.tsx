import { PUBLISHERS } from "@/lib/publishers";
import { useI18n } from "@/lib/i18n";
import PublisherCredibilityBadge from "./PublisherCredibilityBadge";

export default function PublisherSidebar() {
  const { t } = useI18n();
  const sorted = [...PUBLISHERS].sort((a, b) => b.credibilityScore - a.credibilityScore);

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-20 rounded-xl border border-ink-100 bg-white p-4 shadow-card">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-400 mb-3">
          {t("credibility")}
        </h3>
        <ul className="flex flex-col gap-2.5">
          {sorted.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2">
              <a
                href={p.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-700 hover:text-ink-900 hover:underline truncate"
              >
                {p.name}
              </a>
              <PublisherCredibilityBadge score={p.credibilityScore} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
