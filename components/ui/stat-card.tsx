import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import type { ReactNode } from "react";
import type { TrendBadge } from "@/lib/types";

const toneClasses: Record<TrendBadge["tone"], string> = {
  good: "text-good",
  bad: "text-bad",
  neutral: "text-muted",
};

export function TrendLine({ badge }: { badge: TrendBadge }) {
  const Icon = badge.text.startsWith("▲") ? TrendingUp : badge.text.startsWith("▼") ? TrendingDown : Minus;
  // The ▲/▼ glyphs from lib/stats are replaced by icons; the words stay for screen readers.
  const text = badge.text.replace(/^[▲▼]\s*/, "");
  return (
    <p className={`flex min-h-[18px] items-center gap-1 text-[12px] font-semibold ${toneClasses[badge.tone]}`}>
      <Icon aria-hidden className="h-3.5 w-3.5 shrink-0" />
      <span>
        {badge.text.startsWith("▲") && <span className="sr-only">Up </span>}
        {badge.text.startsWith("▼") && <span className="sr-only">Down </span>}
        {text}
      </span>
    </p>
  );
}

export function StatCard({
  label,
  value,
  trend,
  footnote,
  accent,
  children,
}: {
  label: string;
  value: ReactNode;
  trend?: TrendBadge;
  footnote?: ReactNode;
  /** Small colored dot keyed to the metric. */
  accent: "ink" | "pink" | "lavender" | "lime";
  children?: ReactNode;
}) {
  const dot = { ink: "bg-ink", pink: "bg-pink", lavender: "bg-lavender", lime: "bg-lime ring-1 ring-ink/20" }[accent];
  return (
    <div className="flex flex-col rounded-xl border border-line/10 bg-surface p-5 shadow-sm sm:p-6">
      <h3 className="flex items-center gap-2 text-micro font-semibold uppercase text-muted">
        <span aria-hidden className={`h-2 w-2 rounded-full ${dot}`} />
        {label}
      </h3>
      <div className="tabular mt-3 font-display text-[clamp(2.25rem,1.8rem+1.5vw,3rem)] leading-none text-ink">{value}</div>
      <div className="mt-3 space-y-1">
        {trend && <TrendLine badge={trend} />}
        {footnote && <p className="text-[12px] text-muted">{footnote}</p>}
      </div>
      {children}
    </div>
  );
}
