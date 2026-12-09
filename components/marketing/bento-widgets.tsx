"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MiniBars, sampleDay } from "./mini";

/** Urge Map bars that draw in when scrolled into view. */
export function InViewBars({ className = "h-32" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref}>
      <MiniBars values={inView ? sampleDay : sampleDay.map(() => 0)} mode="live" className={className} />
    </div>
  );
}

const SPRINT = 25 * 60;

/** A ticking 25:00 focus ring. Only ticks while visible, to save battery. */
export function FocusTimerMini() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [left, setLeft] = useState(SPRINT - 7);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLeft((s) => (s <= 1 ? SPRINT : s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [inView]);

  const size = 120;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div ref={ref} aria-hidden className="relative grid h-[120px] w-[120px] place-items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-ink/10" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - left / SPRINT)}
          className="stroke-ink transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <span className="tabular font-display text-[30px] leading-none text-ink">
        {mm}:{ss}
      </span>
    </div>
  );
}
