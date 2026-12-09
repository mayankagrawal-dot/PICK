/**
 * Small presentational chart pieces shared by the hero phone, the feature
 * bento and the interactive demo. Pure markup — safe in server components.
 */

/** A deterministic "typical day" of pickups by hour, peaking mid-afternoon. */
export const sampleDay = [0, 0, 0, 0, 0, 0, 1, 2, 3, 2, 1, 2, 3, 2, 4, 6, 5, 3, 2, 2, 3, 2, 1, 1];

export function MiniBars({
  values,
  className = "h-24",
  highlightPeak = true,
  mode = "grow",
  baseDelay = 0,
}: {
  values: number[];
  className?: string;
  highlightPeak?: boolean;
  /** "grow": bars rise in on mount (CSS). "live": bars ease to new values. */
  mode?: "grow" | "live";
  baseDelay?: number;
}) {
  const max = Math.max(1, ...values);
  const peak = values.indexOf(max);
  return (
    <div aria-hidden className={`flex items-end gap-[3px] ${className}`}>
      {values.map((v, i) => {
        const pct = v === 0 ? 0.04 : Math.max(0.08, v / max);
        const isPeak = highlightPeak && i === peak && v > 0;
        const color = isPeak ? "bg-pink" : v === 0 ? "bg-ink/10" : "bg-lavender";
        return mode === "grow" ? (
          <div key={i} className="flex h-full flex-1 items-end">
            <div
              className={`w-full origin-bottom animate-grow-y rounded-t-[3px] rounded-b-[1px] ${color}`}
              style={{ height: `${pct * 100}%`, animationDelay: `${baseDelay + i * 0.025}s` }}
            />
          </div>
        ) : (
          <div key={i} className="flex h-full flex-1 items-end">
            <div
              className={`h-full w-full origin-bottom rounded-t-[3px] rounded-b-[1px] transition-[transform,background-color] duration-700 ease-out ${color}`}
              style={{ transform: `scaleY(${pct})` }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function IntentRing({
  pct,
  size = 88,
  stroke = 9,
  tone = "lime",
}: {
  pct: number;
  size?: number;
  stroke?: number;
  /** "lime" on dark tiles, "ink" on light surfaces (lime alone is too faint on white). */
  tone?: "lime" | "ink";
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className={tone === "lime" ? "stroke-white/15" : "stroke-ink/10"} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct / 100)}
        className={`transition-[stroke-dashoffset] duration-1000 ease-out ${tone === "lime" ? "stroke-lime" : "stroke-ink"}`}
      />
    </svg>
  );
}
