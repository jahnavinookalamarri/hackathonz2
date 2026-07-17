import { VeracityResult } from "@/lib/types";
import AppIcon from "./AppIcon";

const labelStyles: Record<VeracityResult["label"], { icon: "shield-check" | "shield-alert" | "shield-question"; text: string; bg: string }> = {
  verified: { icon: "shield-check", text: "text-verified", bg: "bg-verified-100" },
  mixed: { icon: "shield-alert", text: "text-amber-600", bg: "bg-amber-100" },
  unverified: { icon: "shield-question", text: "text-alert", bg: "bg-alert-100" },
};

export default function VeracityBadge({
  veracity,
  compact = false,
}: {
  veracity: VeracityResult;
  compact?: boolean;
}) {
  const style = labelStyles[veracity.label];
  return (
    <div className="inline-flex flex-col gap-1.5 min-w-[140px]" title={veracity.reasoning}>
      <div
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style.bg} ${style.text} w-fit`}
      >
        <AppIcon name={style.icon} className="w-3.5 h-3.5" />
        <span className="capitalize">{veracity.label}</span>
        <span className="font-mono opacity-70">{veracity.confidenceScore}%</span>
      </div>
      {!compact && (
        <div className="trust-meter w-full">
          <div
            className="trust-meter__marker"
            style={{ left: `${veracity.confidenceScore}%` }}
          />
        </div>
      )}
    </div>
  );
}
