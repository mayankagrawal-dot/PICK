"use client";

import { m, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** A vertical rail that fills with lime as its parent scrolls through view. */
export function ScrollLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div ref={ref} aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-white/10">
      <m.div style={{ scaleY }} className="h-full w-full origin-top bg-lime" />
    </div>
  );
}
