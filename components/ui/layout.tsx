import type { HTMLAttributes, ReactNode } from "react";

export function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`} {...props} />;
}

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-xl border border-line/10 bg-surface shadow-sm ${className}`} {...props} />;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-micro font-semibold uppercase text-muted ${className}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-ink/20" />
      {children}
    </p>
  );
}

interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Used for in-page anchors and aria-labelledby. */
  id: string;
}

/** A landmark section with generous vertical rhythm. Pair with <SectionHeading>. */
export function Section({ id, className = "", children, ...props }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 id={`${id}-title`} className="font-display text-display-lg text-ink">
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-body-lg text-muted ${centered ? "mx-auto" : ""} max-w-2xl`}>{intro}</p>
      )}
    </div>
  );
}
