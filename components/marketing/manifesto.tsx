"use client";

import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/layout";

const lines = [
  "We don't think your phone is the enemy.",
  "We think autopilot is.",
  "The reach before the thought.",
  "The check that answers nothing.",
  "PICK won't lock you out or guilt you in.",
  "It hands the moment back to you —",
  "so the next move is yours.",
];

/**
 * Each line sits in the muted text color (AA contrast at every scroll position)
 * with an ink copy that fades in on top as you scroll. Only that overlay's
 * opacity animates, so the effect stays on the compositor.
 */
function Line({ text, i, progress }: { text: string; i: number; progress: MotionValue<number> }) {
  const start = i / lines.length;
  const end = start + 1 / lines.length;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  return (
    <span className="relative block">
      <span className="text-muted">{text}</span>
      <m.span aria-hidden style={{ opacity }} className="absolute inset-0 text-ink">
        {text}
      </m.span>
    </span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="relative py-28 sm:py-40">
      <Container>
        <h2 id="manifesto-title" className="inline-flex items-center gap-2 text-micro font-semibold uppercase text-muted">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/20" />
          What we believe
        </h2>
        <div ref={ref} className="mt-10 max-w-5xl">
          <p className="font-display text-display-xl text-ink">
            {lines.map((text, i) =>
              reduce ? (
                <span key={i} className="block">
                  {text}
                </span>
              ) : (
                <Line key={i} text={text} i={i} progress={scrollYProgress} />
              )
            )}
          </p>
        </div>
      </Container>
    </section>
  );
}
