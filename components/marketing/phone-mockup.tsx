"use client";

import { Flame, Hand } from "lucide-react";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { motion as tokens } from "@/lib/design/tokens";
import { IntentRing, MiniBars, sampleDay } from "./mini";

const START = 17;

/**
 * The hero device. Tilts toward the cursor (springs, transform-only), floats
 * gently, and "logs a pickup" every few seconds so the dashboard feels alive.
 * Everything inside is decorative; one aria-label describes it for screen readers.
 */
export function PhoneMockup() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-20, -6]), tokens.spring);
  const rotateX = useSpring(useTransform(my, [-1, 1], [10, 2]), tokens.spring);

  const [count, setCount] = useState(START);
  const [tap, setTap] = useState(0);
  const [bars, setBars] = useState(sampleDay);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  // Simulated pickups: bump the counter and the 3 PM bar, then reset.
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setTap((t) => t + 1);
      setCount((c) => (c >= START + 5 ? START : c + 1));
      setBars((b) => {
        const next = [...b];
        const total = next.reduce((a, v) => a + v, 0);
        if (total >= START + 5) return sampleDay;
        next[15] += 1;
        return next;
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  const goalPct = Math.min(100, (count / 30) * 100);

  return (
    <div
      role="img"
      aria-label="The PICK dashboard on a phone: 17 pickups today against a goal of 30, an hourly Urge Map peaking at 3 PM, a 4-day streak and a 64% intentionality score."
      className="relative mx-auto w-[min(300px,78vw)] [perspective:1400px]"
    >
      <div className="animate-float">
        <m.div
          style={reduce ? { rotateY: -12, rotateX: 6 } : { rotateY, rotateX }}
          className="relative rounded-[46px] bg-[#0E0E10] p-[11px] shadow-lg ring-1 ring-black/40 dark:ring-white/15 [transform-style:preserve-3d]"
        >
          <div aria-hidden className="relative aspect-[9/19] overflow-hidden rounded-[36px] bg-bg">
            {/* Status bar + dynamic island */}
            <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-ink">
              <span className="tabular">9:41</span>
              <span className="h-[22px] w-[78px] rounded-full bg-[#0E0E10]" />
              <span className="flex gap-[3px]">
                <span className="h-2.5 w-1 rounded-sm bg-ink/80" />
                <span className="h-2.5 w-1 rounded-sm bg-ink/80" />
                <span className="h-2.5 w-1 rounded-sm bg-ink/30" />
              </span>
            </div>

            <div className="space-y-3 px-4 pt-5">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold tracking-tight text-ink">Today</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold text-bg">
                  <Flame className="h-3 w-3 text-lime" /> 4-day streak
                </span>
              </div>

              <div className="rounded-2xl border border-line/10 bg-surface p-3.5 shadow-xs">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Pickups today</div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <m.span
                    key={count}
                    initial={reduce ? false : { scale: 1.25, opacity: 0.4 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: tokens.ease }}
                    className="tabular inline-block origin-left font-display text-[44px] leading-none text-ink"
                  >
                    {count}
                  </m.span>
                  <span className="text-[11px] text-muted">/ 30 goal</span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className="h-full w-full origin-left rounded-full bg-ink transition-transform duration-700 ease-out"
                    style={{ transform: `scaleX(${goalPct / 100})` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-line/10 bg-surface p-3.5 shadow-xs">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold text-ink">Urge Map</span>
                  <span className="text-[9px] text-muted">peak · 3 PM</span>
                </div>
                <MiniBars values={bars} mode="live" className="mt-2.5 h-14" />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-line/10 bg-surface p-3 shadow-xs">
                  <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">Avg gap</div>
                  <div className="mt-1 font-display text-[24px] leading-none text-ink">38m</div>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-[#0E0E10] p-2.5">
                  <div className="relative">
                    <IntentRing pct={64} size={40} stroke={5} />
                    <span className="absolute inset-0 grid place-items-center text-[9px] font-semibold text-white">
                      64%
                    </span>
                  </div>
                  <span className="text-[9px] font-medium leading-tight text-white/70">on purpose</span>
                </div>
              </div>
            </div>

            {/* Log button with a ripple on every simulated tap */}
            <div className="absolute inset-x-4 bottom-5">
              <div className="relative flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-lime text-[13px] font-semibold text-[#0E0E10] shadow-md">
                {tap > 0 && (
                  <span
                    key={tap}
                    className="absolute left-1/2 top-1/2 -ml-8 -mt-8 h-16 w-16 animate-ripple rounded-full bg-[#0E0E10]/25"
                  />
                )}
                <Hand className="relative h-4 w-4" />
                <span className="relative">Log a pickup</span>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </div>
  );
}
