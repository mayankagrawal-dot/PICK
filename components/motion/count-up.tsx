"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { motion as tokens } from "@/lib/design/tokens";

/**
 * Counts from 0 to `value` when scrolled into view. The server renders the
 * final number (so crawlers, screen readers and no-JS visitors get the real
 * value); the client resets it to 0 only while it's still off-screen.
 */
export function CountUp({
  value,
  duration = 1.8,
  className,
  suffix = "",
}: {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || armed.current) return;
    const rect = el.getBoundingClientRect();
    // Only arm the animation if the number isn't already visible on load.
    if (rect.top > window.innerHeight) {
      el.textContent = `0${suffix}`;
      armed.current = true;
    }
  }, [reduce, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || !armed.current) return;
    const controls = animate(0, value, {
      duration,
      ease: tokens.ease,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, duration, suffix]);

  return (
    <>
      <span ref={ref} aria-hidden className={`tabular ${className ?? ""}`}>
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}
