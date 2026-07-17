import { BiasResult } from "@/lib/types";

const leaningLabel: Record<BiasResult["leaning"], string> = {
  left: "Left",
  "center-left": "Center-left",
  center: "Center",
  "center-right": "Center-right",
  right: "Right",
};

export default function BiasScoreBadge({ bias }: { bias: BiasResult }) {
  return (
    <div className="inline-flex flex-col gap-1 min-w-[140px]" title={bias.notes}>
      <div className="flex items-center justify-between text-[11px] font-mono text-slate">
        <span>L</span>
        <span className="font-semibold text-ink-900">{leaningLabel[bias.leaning]}</span>
        <span>R</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-ink-100">
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-ink-900 border-2 border-paper"
          style={{ left: `calc(${bias.score}% - 5px)` }}
        />
      </div>
    </div>
  );
}
