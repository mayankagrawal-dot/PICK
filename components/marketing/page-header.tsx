import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/layout";

/**
 * Above-the-fold page header. Uses a CSS entrance (not JS) so the H1 — usually
 * the LCP element — paints immediately, with no wait for hydration.
 */
export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <header className="max-w-3xl animate-fade-up">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-5 font-display text-display-xl text-ink">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-body-lg text-muted">{intro}</p>}
    </header>
  );
}
