"use client";

import { Hand, RotateCcw } from "lucide-react";
import { m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { motion as tokens } from "@/lib/design/tokens";
import { MiniBars, sampleDay } from "./mini";

/** Step 1: a pause button. Press it, wait three seconds, ask yourself again. */
export function NoticeDemo() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    if (left === null || left <= 0) return;
    const id = window.setTimeout(() => setLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [left]);

  const label =
    left === null ? "Feel the pull? Pause first." : left > 0 ? `Breathe… ${left}` : "Still want to check? Your call.";

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div className="relative grid h-20 w-20 place-items-center">
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-lime/60" />
        <span aria-hidden className="absolute inset-2 animate-pulse-ring rounded-full bg-lime/40 [animation-delay:0.6s]" />
        <span className="relative h-10 w-10 rounded-full bg-lime ring-2 ring-ink/80" />
      </div>
      <p aria-live="polite" className="min-h-[1.5em] text-center text-small font-medium text-ink">
        {label}
      </p>
      <button
        type="button"
        onClick={() => setLeft(3)}
        disabled={left !== null && left > 0}
        className="rounded-full border border-line/15 bg-surface px-4 py-2 text-small font-medium text-ink shadow-xs transition-colors hover:border-line/30 disabled:opacity-50"
      >
        {left === 0 ? "Try again" : "Take a 3-second pause"}
      </button>
    </div>
  );
}

/** Step 2: the one-tap log, with ripple and a satisfying count bump. */
export function LogDemo() {
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div aria-live="polite" className="text-center">
        <m.span
          key={count}
          initial={reduce || count === 0 ? false : { y: -10, opacity: 0, scale: 1.2 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: tokens.ease }}
          className="tabular inline-block font-display text-[56px] leading-none text-ink"
        >
          {count}
        </m.span>
        <span className="block text-small text-muted">{count === 1 ? "pickup logged" : "pickups logged"}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-lime px-6 text-small font-semibold text-[#0E0E10] shadow-md transition-transform active:scale-95"
        >
          {count > 0 && (
            <span
              key={count}
              aria-hidden
              className="absolute left-1/2 top-1/2 -ml-8 -mt-8 h-16 w-16 animate-ripple rounded-full bg-[#0E0E10]/25"
            />
          )}
          <Hand aria-hidden className="relative h-4 w-4" />
          <span className="relative">Log a pickup</span>
        </button>
        {count > 0 && (
          <button
            type="button"
            onClick={() => setCount(0)}
            aria-label="Reset demo count"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

/** Step 3: the Urge Map draws itself once it scrolls into view. */
export function PatternDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const values = inView ? sampleDay : sampleDay.map(() => 0);

  return (
    <div ref={ref} className="flex h-full flex-col justify-end gap-3">
      <div className="flex items-baseline justify-between text-small">
        <span className="font-semibold text-ink">Your Urge Map</span>
        <span className="text-muted">peak · 3 PM</span>
      </div>
      <MiniBars values={values} mode="live" className="h-28" />
      <div aria-hidden className="flex justify-between text-[10px] text-muted">
        <span>12a</span>
        <span>6a</span>
        <span>12p</span>
        <span>6p</span>
        <span>11p</span>
      </div>
      <p className="sr-only">Example Urge Map: pickups rise through the day and peak around 3 PM.</p>
    </div>
  );
}
