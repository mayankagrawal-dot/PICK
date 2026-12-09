import { ChartColumn, Flame, FlaskConical, Sparkles, Target, Timer } from "lucide-react";
import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Section, SectionHeading } from "@/components/ui/layout";
import { InViewBars, FocusTimerMini } from "./bento-widgets";
import { IntentRing } from "./mini";

function CardHead({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-sunken text-ink">{icon}</span>
        <h3 className="text-[1.125rem] font-semibold tracking-tight text-ink">{title}</h3>
      </div>
      <p className="mt-3 max-w-md text-body text-muted">{children}</p>
    </div>
  );
}

const insights = [
  "Most of today's checks followed “Boredom.” Try a 90-second reset before the next one.",
  "Your highest-risk window is around 3 PM. Phone face-down for that hour tomorrow?",
  "Your average gap between checks is up 6 minutes on yesterday. Quietly excellent.",
];

export function FeatureBento() {
  const icon = "h-[18px] w-[18px]";
  return (
    <Section id="features" className="bg-surface/40">
      <SectionHeading
        id="features"
        eyebrow="Features"
        title={
          <>
            Everything you need to see the habit. <span className="italic text-muted">Nothing that feeds it.</span>
          </>
        }
        intro="No feeds, no badges designed to keep you scrolling. Just a calm, honest picture of how often you reach — and a few gentle tools to reach a little less."
      />

      <RevealGroup className="mt-16 grid auto-rows-[minmax(0,auto)] gap-5 md:grid-cols-2 lg:grid-cols-6">
        <RevealItem className="md:col-span-2 lg:col-span-4">
          <SpotlightCard className="h-full p-7 sm:p-8">
            <CardHead icon={<ChartColumn className={icon} />} title="Urge Map">
              Every pickup lands on a 24-hour map, so your 3 PM slump stops being a surprise and starts being a plan.
            </CardHead>
            <InViewBars className="mt-8 h-36" />
            <div aria-hidden className="mt-2 flex justify-between text-[11px] text-muted">
              <span>Midnight</span>
              <span>6 AM</span>
              <span>Noon</span>
              <span>6 PM</span>
              <span>11 PM</span>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="lg:col-span-2">
          <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-8">
            <CardHead icon={<Flame className={icon} />} title="Streaks">
              Days under your goal, back to back. Miss one? Start again tomorrow. No drama.
            </CardHead>
            <div className="mt-8">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-[64px] leading-none text-ink">4</span>
                <span className="text-small text-muted">days under goal</span>
              </div>
              <div aria-hidden className="mt-4 flex gap-1.5">
                {[1, 1, 0, 1, 1, 1, 1].map((on, i) => (
                  <span
                    key={i}
                    className={`h-2.5 flex-1 rounded-full ${on ? (i >= 3 ? "bg-lime ring-1 ring-ink/20" : "bg-ink/25") : "bg-pink"}`}
                  />
                ))}
              </div>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="lg:col-span-2">
          <SpotlightCard className="flex h-full flex-col justify-between !border-transparent !bg-[#0E0E10] p-7 text-white dark:!border-white/10 sm:p-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lime">
                  <Target className={icon} />
                </span>
                <h3 className="text-[1.125rem] font-semibold tracking-tight">Intentionality</h3>
              </div>
              <p className="mt-3 text-body text-white/65">
                The share of checks you made on purpose. The one number worth growing.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-5">
              <div className="relative">
                <IntentRing pct={64} size={96} stroke={10} tone="lime" />
                <span className="absolute inset-0 grid place-items-center font-display text-[28px]">64%</span>
              </div>
              <p className="text-small text-white/65">
                <span className="text-white">16</span> on purpose
                <br />
                <span className="text-white">9</span> on autopilot
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="md:col-span-2 lg:col-span-4">
          <SpotlightCard className="h-full p-7 sm:p-8">
            <CardHead icon={<Sparkles className={icon} />} title="PICK AI Insights">
              Plain-English notes on your peak trigger, riskiest hour, autopilot ratio and how today compares.
              Rule-based and transparent — computed on your device, never sent anywhere.
            </CardHead>
            <ul className="mt-7 space-y-2.5">
              {insights.map((text) => (
                <li key={text} className="rounded-lg border-l-[3px] border-lime bg-sunken/70 px-4 py-3 text-small text-ink">
                  {text}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="lg:col-span-3">
          <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-8">
            <CardHead icon={<FlaskConical className={icon} />} title="Daily experiments">
              One small, specific challenge each day. Low stakes, real data, surprisingly addictive (the good kind).
            </CardHead>
            <figure className="mt-8 rounded-xl border border-dashed border-line/20 p-5">
              <figcaption className="text-micro font-semibold uppercase text-muted">Today&rsquo;s experiment</figcaption>
              <p className="mt-2 font-display text-display-md text-ink">Keep your phone outside arm&rsquo;s reach during lunch.</p>
            </figure>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="lg:col-span-3">
          <SpotlightCard className="flex h-full flex-col justify-between gap-8 p-7 sm:flex-row sm:items-end sm:p-8">
            <CardHead icon={<Timer className={icon} />} title="Focus sprints">
              Phone down, 25 minutes on the clock. Pick it up anyway? It counts — gently. Finish clean and PICK
              throws you a tiny party.
            </CardHead>
            <FocusTimerMini />
          </SpotlightCard>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
