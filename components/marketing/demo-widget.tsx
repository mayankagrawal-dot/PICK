"use client";

import { ArrowRight, Hand, RotateCcw } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion as tokens } from "@/lib/design/tokens";
import { hourLabel } from "@/lib/stats";
import { MiniBars } from "./mini";

// Same shape of day the app's demo data uses: morning bump, lunch bump,
// mid-afternoon peak, evening wind-down.
const WEIGHTS = [1, 0, 0, 0, 0, 0, 1, 2, 3, 3, 2, 3, 4, 3, 5, 6, 5, 3, 3, 4, 5, 4, 3, 2];
const TOTAL = WEIGHTS.reduce((a, b) => a + b, 0);

function weightedHour(): number {
  let r = Math.random() * TOTAL;
  for (let h = 0; h < WEIGHTS.length; h++) {
    r -= WEIGHTS[h];
    if (r <= 0) return h;
  }
  return 15;
}

export function DemoWidget() {
  const reduce = useReducedMotion();
  const [buckets, setBuckets] = useState<number[]>(() => new Array(24).fill(0));
  const [intentional, setIntentional] = useState(0);
  const [onPurpose, setOnPurpose] = useState(false);
  const [tap, setTap] = useState(0);

  const count = buckets.reduce((a, b) => a + b, 0);
  const max = Math.max(...buckets);
  const peak = buckets.indexOf(max);
  const pct = count ? Math.round((intentional / count) * 100) : null;

  function log() {
    const hour = weightedHour();
    setBuckets((b) => b.map((v, i) => (i === hour ? v + 1 : v)));
    if (onPurpose) setIntentional((n) => n + 1);
    setTap((t) => t + 1);
  }

  function reset() {
    setBuckets(new Array(24).fill(0));
    setIntentional(0);
    setTap(0);
  }

  const summary =
    count === 0
      ? "Nothing logged yet. Press the button to log a pretend pickup."
      : `${count} pretend pickup${count === 1 ? "" : "s"} logged. Busiest hour: ${hourLabel(peak)}.`;

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-md lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col justify-between gap-10 border-b border-line/10 p-7 sm:p-10 lg:border-b-0 lg:border-r">
        <div>
          <div className="text-micro font-semibold uppercase text-muted">Pretend pickups</div>
          <m.div
            key={count}
            initial={reduce || count === 0 ? false : { scale: 1.15, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: tokens.ease }}
            className="tabular mt-2 origin-left font-display text-[clamp(4.5rem,3rem+5vw,7rem)] leading-none text-ink"
          >
            {count}
          </m.div>
          <p className="mt-3 text-small text-muted">
            {pct === null ? "Intentionality: —" : `Intentionality: ${pct}% on purpose`}
          </p>
        </div>

        <div>
          <fieldset className="mb-5">
            <legend className="mb-2 text-small font-medium text-ink">Was this one on purpose?</legend>
            <div className="inline-flex rounded-full bg-sunken p-1">
              {[
                { label: "Autopilot", value: false },
                { label: "On purpose", value: true },
              ].map((opt) => (
                <label
                  key={opt.label}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-small font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${
                    onPurpose === opt.value ? "bg-surface text-ink shadow-xs" : "text-muted hover:text-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name="demo-intent"
                    className="sr-only"
                    checked={onPurpose === opt.value}
                    onChange={() => setOnPurpose(opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={log}
              className="relative inline-flex h-14 items-center gap-2.5 overflow-hidden rounded-full bg-lime px-8 text-body font-semibold text-[#0E0E10] shadow-md transition-[transform,box-shadow] duration-300 hover:shadow-lime active:scale-95"
            >
              {tap > 0 && (
                <span
                  key={tap}
                  aria-hidden
                  className="absolute left-1/2 top-1/2 -ml-10 -mt-10 h-20 w-20 animate-ripple rounded-full bg-[#0E0E10]/25"
                />
              )}
              <Hand aria-hidden className="relative h-5 w-5" />
              <span className="relative">Log a pickup</span>
            </button>
            {count > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-14 items-center gap-2 rounded-full px-4 text-small font-medium text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                <RotateCcw aria-hidden className="h-4 w-4" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[1.125rem] font-semibold tracking-tight text-ink">Demo Urge Map</h3>
          <span className="text-small text-muted">{count > 0 ? `Peak · ${hourLabel(peak)}` : "Waiting for your first tap"}</span>
        </div>
        <MiniBars values={buckets} mode="live" className="mt-8 h-48 sm:h-60" />
        <div aria-hidden className="mt-2 flex justify-between text-[11px] text-muted">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>11 PM</span>
        </div>
        <p aria-live="polite" className="mt-6 text-small text-muted">
          {summary}
        </p>
        <div className="mt-auto pt-8">
          <Button href="/app" variant="secondary">
            Track your real urges <ArrowRight aria-hidden className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
