import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "@/components/motion/magnetic";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,box-shadow,border-color,transform,opacity] duration-300 ease-out active:scale-[0.97] touch-manipulation disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg shadow-md hover:bg-ink/90",
  accent: "bg-lime text-[#0E0E10] shadow-md hover:shadow-lime",
  secondary: "border border-line/15 bg-surface text-ink shadow-xs hover:border-line/30",
  ghost: "text-ink hover:bg-ink/[0.06]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-11 px-5 text-small",
  lg: "h-14 px-7 text-body",
};

export function buttonClasses({ variant = "primary", size = "md", className = "" } = {} as {
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps &
  (
    | ({ href: string } & { onClick?: never; type?: never })
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** One button for every surface: renders a Link when given `href`, a <button> otherwise. */
export function Button({ variant, size, magnetic = false, className, children, ...rest }: ButtonProps) {
  const classes = buttonClasses({ variant, size, className });
  const el =
    "href" in rest && rest.href !== undefined ? (
      <Link href={rest.href} className={classes}>
        {children}
      </Link>
    ) : (
      <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
