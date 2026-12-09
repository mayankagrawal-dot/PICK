"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/lib/faq";

export function FaqAccordion({
  items,
  defaultOpen = 0,
  headingLevel = 3,
}: {
  items: Faq[];
  defaultOpen?: number | null;
  /** Question heading level: 2 directly under a page H1, 3 under a section H2. */
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen === null ? [] : [defaultOpen]));
  const baseId = useId();

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="divide-y divide-line/10 rounded-2xl border border-line/10 bg-surface shadow-sm">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div key={item.q}>
            <Heading>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-body-lg font-medium text-ink transition-colors hover:bg-ink/[0.02] sm:px-8 sm:py-6"
              >
                {item.q}
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line/15 transition-[transform,background-color] duration-500 ease-out ${
                    isOpen ? "rotate-45 bg-lime text-[#0E0E10]" : ""
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl px-6 pb-6 text-body text-muted sm:px-8">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
