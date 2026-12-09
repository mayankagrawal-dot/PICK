import type { CSSProperties, ReactNode } from "react";

type Tag = "div" | "li" | "section" | "article" | "p" | "span" | "ul" | "ol";

/**
 * Scroll reveals, done in CSS. Elements render with `data-reveal` and fade +
 * rise in when <RevealObserver> (one shared IntersectionObserver) adds
 * `.is-revealed`. No per-element JavaScript, so nothing to hydrate — this used
 * to be ~20 Motion components on the homepage and dominated mobile TBT.
 *
 * - No JS: a <noscript> rule in the root layout shows everything.
 * - Reduced motion: shown immediately (see globals.css).
 * - Only opacity/transform transition, so there is no layout shift.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  as?: Tag;
}) {
  const style = delay ? ({ transitionDelay: `${delay}s` } as CSSProperties) : undefined;
  return (
    <Comp data-reveal className={className} style={style}>
      {children}
    </Comp>
  );
}

/** Children marked with <RevealItem> stagger in by position (see globals.css). */
export function RevealGroup({ children, className, as: Comp = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  return (
    <Comp data-reveal-group className={className}>
      {children}
    </Comp>
  );
}

export function RevealItem({ children, className, as: Comp = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  return (
    <Comp data-reveal className={className}>
      {children}
    </Comp>
  );
}
