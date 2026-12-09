"use client";

import { Dices, Flame, Hand } from "lucide-react";
import { forwardRef, useState } from "react";

interface LogHeroProps {
  streak: number;
  /** Bumps when the streak just grew — triggers the glow. */
  streakPulse: number;
  onLog: () => void;
  onSeedDemo: () => void;
}

/** The big, satisfying log button: press-down, ripple, done. */
export const LogButton = forwardRef<HTMLButtonElement, { onLog: () => void; className?: string; size?: "lg" | "xl" }>(
  function LogButton({ onLog, className = "", size = "xl" }, ref) {
    const [ripple, setRipple] = useState(0);
    return (
      <button
        ref={ref}
        type="button"
        onClick={() => {
          setRipple((r) => r + 1);
          onLog();
        }}
        className={`relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-lime font-semibold text-[#0E0E10] shadow-md transition-[transform,box-shadow] duration-300 ease-out hover:shadow-lime active:scale-[0.96] ${
          size === "xl" ? "h-16 px-10 text-body-lg" : "h-14 w-full px-8 text-body"
        } ${className}`}
      >
        {ripple > 0 && (
          <span
            key={ripple}
            aria-hidden
            className="absolute left-1/2 top-1/2 -ml-12 -mt-12 h-24 w-24 animate-ripple rounded-full bg-[#0E0E10]/25"
          />
        )}
        <Hand aria-hidden className="relative h-5 w-5" />
        <span className="relative">Log a pickup</span>
      </button>
    );
  }
);

export const LogHero = forwardRef<HTMLButtonElement, LogHeroProps>(function LogHero(
  { streak, streakPulse, onLog, onSeedDemo },
  logRef
) {
  const today = new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  return (
    <section
      aria-labelledby="log-title"
      className="relative overflow-hidden rounded-2xl border border-line/10 bg-surface p-6 shadow-sm sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 80% at 100% 0%, rgb(var(--c-lime) / 0.18), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgb(var(--c-lavender) / 0.18), transparent 70%)",
        }}
      />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-micro font-semibold uppercase text-muted">{today}</p>
          <h2 id="log-title" className="mt-3 font-display text-display-lg text-ink">
            Felt the pull? <span className="italic text-muted">Log it.</span>
          </h2>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span
              key={streakPulse}
              className={`inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-small font-medium text-bg ${
                streakPulse ? "animate-[streak-glow_1.6s_cubic-bezier(0.22,1,0.36,1)]" : ""
              }`}
            >
              <Flame aria-hidden className="h-4 w-4 text-lime" />
              {streak > 0 ? `${streak}-day streak under your goal` : "Start your streak today"}
            </span>
            <button
              type="button"
              onClick={onSeedDemo}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-small font-medium text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink"
            >
              <Dices aria-hidden className="h-4 w-4" /> Load demo data
            </button>
          </div>
        </div>

        <div className="hidden flex-col items-center gap-2.5 sm:flex lg:items-end">
          <LogButton ref={logRef} onLog={onLog} />
          <p className="text-small text-muted">
            or press <kbd>Space</kbd>
          </p>
        </div>
      </div>
    </section>
  );
});

/** Thumb-reach log button pinned to the bottom on phones. */
export function MobileLogBar({ onLog }: { onLog: () => void }) {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line/10 bg-bg/80 px-4 pt-3 backdrop-blur-xl sm:hidden">
      <LogButton onLog={onLog} size="lg" />
    </div>
  );
}
