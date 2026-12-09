"use client";

import { m, useReducedMotion } from "motion/react";
import { IntentRing } from "@/components/marketing/mini";
import { StatCard } from "@/components/ui/stat-card";
import { DAILY_GOAL } from "@/lib/constants";
import { motion as tokens } from "@/lib/design/tokens";
import { dayStats, formatMinutes, getPickupsForDay, trendBadge } from "@/lib/stats";
import type { PickupEvent } from "@/lib/types";

export function StatsGrid({ pickups }: { pickups: PickupEvent[] }) {
  const reduce = useReducedMotion();
  const today = dayStats(getPickupsForDay(pickups, 0));
  const yesterday = dayStats(getPickupsForDay(pickups, 1));

  const countTrend = trendBadge(today.count, yesterday.count > 0 ? yesterday.count : null, {
    higherIsBetter: false,
    unit: "",
  });
  const longestTrend = trendBadge(today.longestGap, yesterday.longestGap, { higherIsBetter: true, unit: "m" });
  const avgTrend = trendBadge(today.avgGap, yesterday.avgGap, { higherIsBetter: true, unit: "m" });
  const intentionalTrend = trendBadge(today.intentionalPct, yesterday.intentionalPct, {
    higherIsBetter: true,
    unit: "%",
  });

  const progress = Math.min(1, today.count / DAILY_GOAL);
  const overGoal = today.count > DAILY_GOAL;

  return (
    <section aria-labelledby="stats-title">
      <h2 id="stats-title" className="sr-only">
        Today&rsquo;s stats
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          label="Pickups today"
          accent="ink"
          value={
            <m.span
              key={today.count}
              initial={reduce || today.count === 0 ? false : { scale: 1.22, y: -4 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              className="inline-block origin-left"
            >
              {today.count}
            </m.span>
          }
          trend={countTrend}
          footnote={`Goal: under ${DAILY_GOAL}`}
        >
          <div
            className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/10"
            role="progressbar"
            aria-label="Progress toward daily pickup limit"
            aria-valuemin={0}
            aria-valuemax={DAILY_GOAL}
            aria-valuenow={Math.min(today.count, DAILY_GOAL)}
          >
            <div
              className={`h-full w-full origin-left rounded-full transition-[transform,background-color] duration-700 ease-out ${
                overGoal ? "bg-pink" : "bg-ink"
              }`}
              style={{ transform: `scaleX(${progress})`, transitionTimingFunction: tokens.easeCss }}
            />
          </div>
        </StatCard>

        <StatCard
          label="Longest gap"
          accent="pink"
          value={formatMinutes(today.longestGap)}
          trend={longestTrend}
          footnote="between pickups today"
        />

        <StatCard
          label="Average gap"
          accent="lavender"
          value={formatMinutes(today.avgGap)}
          trend={avgTrend}
          footnote="time between checks"
        />

        <StatCard
          label="Intentionality"
          accent="lime"
          value={
            <span className="flex items-center justify-between gap-3">
              <span>{today.intentionalPct == null ? "—" : `${today.intentionalPct}%`}</span>
              <span className="hidden sm:block">
                <IntentRing pct={today.intentionalPct ?? 0} size={44} stroke={5} tone="ink" />
              </span>
            </span>
          }
          trend={intentionalTrend}
          footnote="checks made on purpose"
        />
      </div>
    </section>
  );
}
