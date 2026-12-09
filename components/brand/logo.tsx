import Link from "next/link";

/**
 * The PICK mark: a "P" on a dark tile, with a lime notification dot on the
 * corner — the urge itself. The dot grows slightly on hover; nothing else moves.
 */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" aria-hidden className={`shrink-0 overflow-visible ${className}`}>
      <rect x="0" y="4" width="30" height="30" rx="9" className="fill-ink" />
      <path
        d="M10.5 27V11.5h5.25a4.75 4.75 0 0 1 0 9.5H10.5"
        fill="none"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-bg"
      />
      <circle
        cx="27"
        cy="7"
        r="5"
        strokeWidth="2.5"
        className="origin-[27px_7px] fill-lime stroke-bg transition-transform duration-500 ease-out group-hover/logo:scale-125"
      />
    </svg>
  );
}

export function Logo({ href = "/", className = "" }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`group/logo inline-flex items-center gap-2.5 rounded-md ${className}`}
      aria-label="PICK — home"
    >
      <LogoMark />
      <span className="text-[1.15rem] font-semibold tracking-[-0.04em] text-ink">PICK</span>
    </Link>
  );
}
