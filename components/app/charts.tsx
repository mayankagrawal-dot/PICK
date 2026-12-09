import { BarChart } from "@/components/ui/bar-chart";
import { DAILY_GOAL, TREND_DAYS } from "@/lib/constants";
import { bucketByHour, buildTrendOverview, getPickupsForDay, hourLabel, mostCommonTrigger } from "@/lib/stats";
import type { PickupEvent } from "@/lib/types";
import { Panel } from "./panel";

export function UrgeMap({ pickups }: { pickups: PickupEvent[] }) {
  const today = getPickupsForDay(pickups, 0);
  const buckets = bucketByHour(today);
  const max = Math.max(1, ...buckets);
  const peakHour = buckets.indexOf(max);
  const trigger = mostCommonTrigger(today).trigger;

  const insight =
    today.length === 0
      ? "No pickups logged yet today — log one to start the map."
      : `Your checks spike around ${hourLabel(peakHour)}${trigger ? `, often after “${trigger}”` : ""}.`;

  const busiest = buckets
    .map((count, hour) => ({ count, hour }))
    .filter((b) => b.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((b) => `${hourLabel(b.hour)} (${b.count})`)
    .join(", ");

  return (
    <Panel id="urge-map" title="Urge Map" meta="Pickups by hour, today">
      <BarChart
        height={150}
        gap="gap-[3px] sm:gap-1"
        barMaxWidth={24}
        summary={
          today.length === 0
            ? "Urge Map: no pickups logged today."
            : `Urge Map for today: ${today.length} pickups. Busiest hours: ${busiest}.`
        }
        bars={buckets.map((count, hour) => ({
          key: hour,
          value: count,
          label: hour % 3 === 0 ? hourLabel(hour).replace("M", "") : "",
          tone: count === 0 ? "muted" : count === max ? "accent" : "default",
          title: `${count} pickup${count === 1 ? "" : "s"} at ${hourLabel(hour)}`,
        }))}
      />
      <p className="mt-5 text-small text-muted">{insight}</p>
    </Panel>
  );
}

export function TrendChart({ pickups }: { pickups: PickupEvent[] }) {
  const days = buildTrendOverview(pickups);
  const summary = `Last ${TREND_DAYS} days of pickups against a goal of ${DAILY_GOAL}: ${days
    .map((d) => `${d.label} ${d.count}`)
    .join(", ")}.`;

  return (
    <Panel id="trend" title={`Last ${TREND_DAYS} Days`} meta="Total pickups per day · dashed line = daily goal">
      <BarChart
        height={180}
        goal={DAILY_GOAL}
        showValues
        summary={summary}
        bars={days.map((d) => ({
          key: d.offset,
          value: d.count,
          label: d.label,
          tone: d.count > DAILY_GOAL ? "warn" : "default",
          ring: d.isToday,
          title: `${d.label}: ${d.count} pickups`,
        }))}
      />
    </Panel>
  );
}
