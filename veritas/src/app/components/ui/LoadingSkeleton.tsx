import clsx from "clsx";

export default function LoadingSkeleton({ variant = "card" }: { variant?: "card" | "line" }) {
  if (variant === "line") {
    return <div className="h-3 rounded bg-ink-100 animate-pulse w-full" />;
  }
  return (
    <div className="rounded-xl border border-ink-100 bg-white p-4 shadow-card">
      <div className="h-40 rounded-lg bg-ink-100 animate-pulse mb-4" />
      <div className={clsx("h-3 rounded bg-ink-100 animate-pulse mb-2 w-1/3")} />
      <div className="h-5 rounded bg-ink-100 animate-pulse mb-2 w-5/6" />
      <div className="h-3 rounded bg-ink-100 animate-pulse mb-1 w-full" />
      <div className="h-3 rounded bg-ink-100 animate-pulse w-4/5" />
    </div>
  );
}
