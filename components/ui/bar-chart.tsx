export interface Bar {
  key: string | number;
  value: number;
  /** Axis label under the bar (empty string for none). */
  label?: string;
  tone?: "default" | "accent" | "warn" | "muted";
  /** Outline the bar (e.g. "today"). */
  ring?: boolean;
  /** Tooltip text. */
  title?: string;
}

const tones = {
  default: "bg-lavender",
  accent: "bg-pink",
  warn: "bg-lavender-deep",
  muted: "bg-ink/10",
};

/**
 * Accessible bar chart. Bars grow with `transform: scaleY` (no layout work),
 * and the whole figure is exposed to assistive tech as one image with a
 * plain-English `summary` instead of dozens of unlabeled shapes.
 */
export function BarChart({
  bars,
  summary,
  height = 160,
  max: maxOverride,
  goal,
  showValues = false,
  gap = "gap-1.5 sm:gap-2",
  barMaxWidth = 46,
}: {
  bars: Bar[];
  summary: string;
  height?: number;
  max?: number;
  goal?: number;
  showValues?: boolean;
  gap?: string;
  barMaxWidth?: number;
}) {
  const max = Math.max(1, maxOverride ?? 0, goal ?? 0, ...bars.map((b) => b.value));
  const goalPct = goal ? Math.min(100, (goal / max) * 100) : null;

  return (
    <figure role="img" aria-label={summary} className="m-0">
      <div aria-hidden>
        <div className={`relative flex items-end border-b border-line/20 ${gap}`} style={{ height }}>
          {goalPct !== null && (
            <div
              className="pointer-events-none absolute inset-x-0 z-[2] border-t-2 border-dashed border-ink/30"
              style={{ bottom: `${goalPct}%` }}
            >
              <span className="absolute -top-5 left-0 rounded bg-surface/90 px-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                Goal {goal}
              </span>
            </div>
          )}
          {bars.map((b) => {
            const pct = b.value === 0 ? 0.02 : Math.max(0.05, b.value / max);
            return (
              <div key={b.key} className="relative z-[1] flex h-full flex-1 items-end justify-center" title={b.title}>
                {showValues && b.value > 0 && (
                  <span
                    className="tabular absolute z-[3] -translate-y-1.5 text-[11px] font-semibold text-ink transition-[bottom] duration-700 ease-out"
                    style={{ bottom: `${pct * 100}%` }}
                  >
                    {b.value}
                  </span>
                )}
                <div
                  className={`h-full w-full origin-bottom rounded-t-[6px] rounded-b-[2px] transition-[transform,background-color] duration-700 ease-out ${
                    tones[b.tone ?? "default"]
                  } ${b.ring ? "outline outline-2 outline-offset-2 outline-ink" : ""}`}
                  style={{ transform: `scaleY(${pct})`, maxWidth: barMaxWidth }}
                />
              </div>
            );
          })}
        </div>
        <div className={`mt-2 flex ${gap}`}>
          {bars.map((b) => (
            <div key={b.key} className="flex-1 text-center text-[10px] font-medium uppercase tracking-wide text-muted sm:text-[11px]">
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
