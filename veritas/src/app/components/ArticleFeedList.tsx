"use client";

import { useEffect, useMemo, useState } from "react";
import { Article } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import ArticleCard from "./ArticleCard";
import LoadingSkeleton from "./ui/LoadingSkeleton";
import NewsFeedFilters, { FeedFilterState } from "./NewsFeedFilters";
import BreakingTicker from "./BreakingTicker";

export default function ArticleFeedList() {
  const { t } = useI18n();
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [filters, setFilters] = useState<FeedFilterState>({
    query: "",
    category: "",
    minVeracity: 0,
  });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/articles")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setArticles(data.articles ?? []);
      })
      .catch(() => {
        if (!cancelled) setArticles([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!articles) return [];
    return articles.filter((a) => {
      if (filters.category && a.category !== filters.category) return false;
      if (a.veracity.confidenceScore < filters.minVeracity) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        return (
          a.headlineEn.toLowerCase().includes(q) ||
          a.summaryEn.toLowerCase().includes(q) ||
          a.publisherName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [articles, filters]);

  return (
    <div className="flex flex-col gap-4">
      {articles && <BreakingTicker articles={articles} />}
      <NewsFeedFilters filters={filters} onChange={setFilters} />

      {!articles ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <LoadingSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-sm text-slate py-16">{t("noArticles")}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
