import { FlaskConical, Sparkles, Timer, Trash2 } from "lucide-react";
import { experimentOfTheDay, generateInsights } from "@/lib/stats";
import type { PickupEvent } from "@/lib/types";
import { Panel } from "./panel";
import { TRIGGER_ICON } from "./trigger-icons";

export function InsightsPanel({ pickups }: { pickups: PickupEvent[] }) {
  const insights = generateInsights(pickups);
  return (
    <Panel
      id="insights"
      title={
        <span className="inline-flex items-center gap-2">
          <Sparkles aria-hidden className="h-5 w-5" /> PICK AI Insights
        </span>
      }
      meta="Rule-based · computed on your device"
    >
      <ul className="flex flex-col gap-3" aria-live="polite">
        {insights.map((text) => (
          <li key={text} className="rounded-lg border-l-[3px] border-lime bg-sunken/70 px-4 py-3.5 text-small leading-relaxed text-ink">
            {text}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function ExperimentPanel({ onStartFocus }: { onStartFocus: () => void }) {
  return (
    <Panel
      id="experiment"
      title={
        <span className="inline-flex items-center gap-2">
          <FlaskConical aria-hidden className="h-5 w-5" /> Today&rsquo;s Experiment
        </span>
      }
    >
      <p className="flex-1 rounded-xl border border-dashed border-line/20 p-5 font-display text-display-md text-ink">
        {experimentOfTheDay()}
      </p>
      <button
        type="button"
        onClick={onStartFocus}
        className="mt-5 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-6 font-medium text-bg shadow-md transition-[transform,background-color] hover:bg-ink/90 active:scale-[0.97]"
      >
        <Timer aria-hidden className="h-5 w-5" /> Start phone-down focus sprint
      </button>
    </Panel>
  );
}

export function RecentList({ pickups, onReset }: { pickups: PickupEvent[]; onReset: () => void }) {
  const recent = [...pickups]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  return (
    <Panel
      id="recent"
      title="Recent pickups"
      action={
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-small font-medium text-bad transition-colors hover:bg-bad/10"
        >
          <Trash2 aria-hidden className="h-4 w-4" /> Reset all data
        </button>
      }
    >
      {recent.length === 0 ? (
        <p className="py-2 text-muted">No pickups logged yet. Hit the big button — it doesn&rsquo;t bite.</p>
      ) : (
        <ul className="-mx-2 flex max-h-[320px] flex-col overflow-y-auto">
          {recent.map((p) => {
            const Icon = TRIGGER_ICON[p.trigger];
            const time = new Date(p.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            return (
              <li key={p.id} className="flex items-center justify-between gap-4 rounded-lg px-2 py-3 text-small odd:bg-sunken/40">
                <span className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-sunken text-ink">
                    <Icon aria-hidden className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="tabular font-semibold text-ink">{time}</span>
                    <span className="ml-2 text-muted">{p.trigger}</span>
                  </span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#0E0E10] ${
                    p.intentional ? "bg-lime" : "bg-pink"
                  }`}
                >
                  {p.intentional ? "intentional" : "autopilot"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
