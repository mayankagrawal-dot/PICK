"use client";

import { PartyPopper, Sprout, Trophy, type LucideIcon } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { FOCUS_MINUTES } from "@/lib/constants";

export interface FocusResult {
  kind: "protected" | "complete" | "early";
  title: string;
  message: string;
}

const RESULT_ICON: Record<FocusResult["kind"], LucideIcon> = {
  protected: PartyPopper,
  complete: Trophy,
  early: Sprout,
};

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

/** Full-screen native dialog: focus is trapped inside and the page behind is inert. */
function FullscreenDialog({
  label,
  onEscape,
  children,
}: {
  label: string;
  onEscape?: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onEscape?.();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0E0E10] p-0 text-[#F4F1EA] backdrop:bg-[#0E0E10]"
    >
      <div className="grid h-full place-items-center px-6">{children}</div>
    </dialog>
  );
}

export function FocusOverlay({
  secondsLeft,
  interruptions,
  onBreak,
  onExit,
}: {
  secondsLeft: number;
  interruptions: number;
  onBreak: () => void;
  onExit: () => void;
}) {
  const total = FOCUS_MINUTES * 60;
  const size = 300;
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <FullscreenDialog label="Focus sprint">
      <div className="text-center">
        <p className="text-micro font-semibold uppercase text-white/55">Focus sprint</p>
        <div className="relative mx-auto mt-8 grid aspect-square w-[min(300px,72vw)] place-items-center">
          <svg viewBox={`0 0 ${size} ${size}`} aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} stroke="rgb(255 255 255 / 0.1)" />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - secondsLeft / total)}
              stroke="#D4FF3A"
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          </svg>
          <div
            role="timer"
            aria-label={`${Math.ceil(secondsLeft / 60)} minutes remaining`}
            className="tabular font-display text-[clamp(3.5rem,2rem+8vw,5.5rem)] leading-none"
          >
            {formatTimer(secondsLeft)}
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-sm text-body-lg text-white/75">
          Leave your phone out of reach. One tiny pause can change the pattern.
        </p>
        {interruptions > 0 && (
          <p className="mt-3 text-small text-white/55">
            {interruptions} pickup{interruptions === 1 ? "" : "s"} so far — that&rsquo;s okay. Keep going.
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onBreak}
            className="h-12 rounded-full border border-white/20 px-6 text-small font-medium transition-colors hover:bg-white/10"
          >
            I picked up my phone
          </button>
          <button
            type="button"
            onClick={onExit}
            className="h-12 rounded-full px-6 text-small font-medium text-white/60 transition-colors hover:text-white"
          >
            Exit sprint
          </button>
        </div>
      </div>
    </FullscreenDialog>
  );
}

export function FocusResultOverlay({ result, onClose }: { result: FocusResult; onClose: () => void }) {
  const Icon = RESULT_ICON[result.kind];
  return (
    <FullscreenDialog label={result.title} onEscape={onClose}>
      <div className="max-w-md text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-lime text-[#0E0E10]">
          <Icon aria-hidden className="h-9 w-9" />
        </span>
        <h2 className="mt-8 font-display text-display-lg">{result.title}</h2>
        <p className="mt-4 text-body-lg text-white/75">{result.message}</p>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="mt-10 h-14 rounded-full bg-lime px-8 font-semibold text-[#0E0E10] transition-transform active:scale-[0.97]"
        >
          Back to dashboard
        </button>
      </div>
    </FullscreenDialog>
  );
}
