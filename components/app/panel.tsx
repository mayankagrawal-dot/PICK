import type { ReactNode } from "react";

/** Dashboard card with a consistent header row. */
export function Panel({
  id,
  title,
  meta,
  action,
  className = "",
  children,
}: {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={`flex flex-col rounded-2xl border border-line/10 bg-surface p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-title`} className="text-[1.25rem] font-semibold tracking-tight text-ink">
          {title}
        </h2>
        {meta && <p className="text-small text-muted">{meta}</p>}
        {action}
      </div>
      {children}
    </section>
  );
}
