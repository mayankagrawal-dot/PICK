"use client";

import { Bot, CircleCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TRIGGERS } from "@/lib/constants";
import type { Trigger } from "@/lib/types";
import { TRIGGER_ICON } from "./trigger-icons";

interface ReasonDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (trigger: Trigger, intentional: boolean) => void;
  onSkip: () => void;
}

export function ReasonDialog({ open, onClose, onSubmit, onSkip }: ReasonDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [pendingTrigger, setPendingTrigger] = useState<Trigger | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function choose(intentional: boolean) {
    onSubmit(pendingTrigger ?? TRIGGERS[Math.floor(Math.random() * TRIGGERS.length)], intentional);
    setPendingTrigger(null);
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="reason-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[min(92vw,520px)] rounded-2xl border border-line/10 bg-surface p-0 text-ink shadow-lg"
    >
      <div className="p-6 sm:p-8">
        <h2 id="reason-title" className="font-display text-display-md">
          What pulled you in?
        </h2>
        <p className="mt-1.5 text-small text-muted">Optional — but it&rsquo;s how PICK finds your triggers.</p>

        <fieldset className="mt-6">
          <legend className="sr-only">Trigger</legend>
          <div className="flex flex-wrap gap-2">
            {TRIGGERS.map((trigger) => {
              const Icon = TRIGGER_ICON[trigger];
              const selected = pendingTrigger === trigger;
              return (
                <button
                  key={trigger}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPendingTrigger(selected ? null : trigger)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-small font-medium transition-colors ${
                    selected
                      ? "border-ink bg-ink text-bg"
                      : "border-line/15 bg-surface text-ink hover:border-line/30 hover:bg-sunken"
                  }`}
                >
                  <Icon aria-hidden className="h-4 w-4" />
                  {trigger}
                </button>
              );
            })}
          </div>
        </fieldset>

        <h3 className="mt-8 text-small font-semibold text-ink">Was it on purpose?</h3>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => choose(true)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime text-small font-semibold text-[#0E0E10] transition-transform active:scale-[0.97]"
          >
            <CircleCheck aria-hidden className="h-4 w-4" /> Yes, on purpose
          </button>
          <button
            type="button"
            onClick={() => choose(false)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pink text-small font-semibold text-[#0E0E10] transition-transform active:scale-[0.97]"
          >
            <Bot aria-hidden className="h-4 w-4" /> No, autopilot
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onSkip}
            className="rounded-full px-1 text-small font-medium text-muted underline underline-offset-4 hover:text-ink"
          >
            Skip &amp; just log it
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-1 text-small font-medium text-muted hover:text-ink"
          >
            Cancel
          </button>
        </div>
      </div>
    </dialog>
  );
}
