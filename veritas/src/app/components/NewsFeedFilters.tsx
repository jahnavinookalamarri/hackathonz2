"use client";

import { useI18n } from "@/lib/i18n";
import AppIcon from "./ui/AppIcon";

export interface FeedFilterState {
  query: string;
  category: string;
  minVeracity: number;
}

const CATEGORIES = ["Politics", "Business", "Technology", "Sports", "World", "Health", "Science", "Entertainment", "Other"];

export default function NewsFeedFilters({
  filters,
  onChange,
}: {
  filters: FeedFilterState;
  onChange: (next: FeedFilterState) => void;
}) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center bg-white border border-ink-100 rounded-xl p-3 shadow-card">
      <div className="flex items-center gap-2 flex-1 bg-paper rounded-lg px-3 py-2">
        <AppIcon name="search" className="w-4 h-4 text-slate" />
        <input
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          placeholder={t("searchPlaceholder")}
          className="bg-transparent outline-none text-sm flex-1 placeholder:text-slate"
        />
      </div>

      <select
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
        className="text-sm rounded-lg border border-ink-100 px-3 py-2 bg-white"
      >
        <option value="">{t("allCategories")}</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-2 text-xs text-slate whitespace-nowrap">
        <AppIcon name="filter" className="w-4 h-4" />
        {t("veracity")} ≥
        <input
          type="range"
          min={0}
          max={100}
          step={10}
          value={filters.minVeracity}
          onChange={(e) => onChange({ ...filters, minVeracity: Number(e.target.value) })}
          className="accent-verified"
        />
        <span className="font-mono w-8">{filters.minVeracity}%</span>
      </div>
    </div>
  );
}
