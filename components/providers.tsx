"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { motion as tokens } from "@/lib/design/tokens";

// Animation features are code-split: the ~15kb bundle loads after first paint.
const loadFeatures = () => import("./motion/features").then((mod) => mod.default);

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ ease: tokens.ease, duration: tokens.duration.base }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
