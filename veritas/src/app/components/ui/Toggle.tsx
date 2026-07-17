"use client";

import clsx from "clsx";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  onLabel?: string;
  offLabel?: string;
}

export default function Toggle({ checked, onChange, label, onLabel, offLabel }: ToggleProps) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      {label && <span className="text-sm text-ink-700">{label}</span>}
      <span className="flex items-center gap-1.5 text-xs font-mono text-slate">
        {offLabel && <span className={clsx(!checked && "text-ink-900 font-semibold")}>{offLabel}</span>}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={clsx(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            checked ? "bg-verified" : "bg-ink-100",
          )}
        >
          <span
            className={clsx(
              "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow",
              checked ? "translate-x-6" : "translate-x-1",
            )}
          />
        </button>
        {onLabel && <span className={clsx(checked && "text-ink-900 font-semibold")}>{onLabel}</span>}
      </span>
    </label>
  );
}
