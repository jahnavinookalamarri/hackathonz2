import clsx from "clsx";

export default function PublisherCredibilityBadge({ score }: { score: number }) {
  const tier = score >= 80 ? "high" : score >= 60 ? "medium" : "low";
  const styles = {
    high: "bg-verified-100 text-verified",
    medium: "bg-amber-100 text-amber-600",
    low: "bg-alert-100 text-alert",
  } as const;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-mono font-semibold",
        styles[tier],
      )}
    >
      {score}
    </span>
  );
}
