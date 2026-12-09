/**
 * PICK design tokens — the single source of truth for the visual system.
 *
 * Colors are injected as CSS custom properties by the Tailwind plugin in
 * `tailwind.config.ts`, so `bg-surface`, `text-ink`, `border-line/10` etc.
 * flip automatically between light and dark without `dark:` variants.
 * Everything else (type, radii, shadows, motion) is consumed directly.
 */

export type Palette = Record<
  | "bg" // page background
  | "surface" // cards
  | "sunken" // wells inside cards, input backgrounds
  | "ink" // primary text / inverted fills
  | "muted" // secondary text (AA on bg AND surface)
  | "line" // hairline borders — always used with an alpha (border-line/10)
  | "lime" // signature accent — only ever behind ink-colored text in light mode
  | "pink" // secondary accent, "autopilot" / over-goal
  | "lavender" // chart fill
  | "lavenderDeep" // chart fill, over-goal days
  | "good" // positive trend text
  | "bad" // negative trend text
  | "shadow", // shadow tint
  string
>;

export const light: Palette = {
  bg: "#FAF7F2",
  surface: "#FFFFFF",
  sunken: "#F3EEE5",
  ink: "#0E0E10",
  muted: "#5F5A53",
  line: "#0E0E10",
  lime: "#D4FF3A",
  pink: "#FF9ECB",
  lavender: "#CBB9F8",
  lavenderDeep: "#8F6AE4",
  good: "#047857",
  bad: "#B42318",
  shadow: "#2A2016",
};

export const dark: Palette = {
  bg: "#0E0E10",
  surface: "#17171A",
  sunken: "#202024",
  ink: "#F4F1EA",
  muted: "#A9A39B",
  line: "#FFFFFF",
  lime: "#D4FF3A",
  pink: "#FF9ECB",
  lavender: "#B7A2F5",
  lavenderDeep: "#9C7CF0",
  good: "#6EE7B7",
  bad: "#FDA29B",
  shadow: "#000000",
};

/** Fluid type scale: [font-size, { lineHeight, letterSpacing }] */
export const typeScale = {
  "display-2xl": ["clamp(3.25rem, 1.5rem + 7vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
  "display-xl": ["clamp(2.5rem, 1.4rem + 4.4vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
  "display-lg": ["clamp(2rem, 1.35rem + 2.6vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
  "display-md": ["clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
  "body-lg": ["1.125rem", { lineHeight: "1.65", letterSpacing: "-0.005em" }],
  body: ["1rem", { lineHeight: "1.6", letterSpacing: "-0.003em" }],
  small: ["0.875rem", { lineHeight: "1.5", letterSpacing: "0" }],
  micro: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
} as const;

/** Radii — large and soft. */
export const radii = {
  sm: "12px",
  md: "16px",
  lg: "20px",
  xl: "24px",
  "2xl": "28px",
} as const;

/** Layered shadows, tinted via the `shadow` color token. */
export const shadows = {
  xs: "0 1px 2px rgb(var(--c-shadow) / 0.05)",
  sm: "0 1px 2px rgb(var(--c-shadow) / 0.04), 0 2px 6px -2px rgb(var(--c-shadow) / 0.06)",
  md: "0 1px 2px rgb(var(--c-shadow) / 0.04), 0 10px 30px -12px rgb(var(--c-shadow) / 0.14)",
  lg: "0 2px 6px rgb(var(--c-shadow) / 0.05), 0 30px 60px -20px rgb(var(--c-shadow) / 0.22)",
  lime: "0 0 0 1px rgb(var(--c-lime) / 0.7), 0 10px 40px -8px rgb(var(--c-lime) / 0.55)",
} as const;

/** Motion presets — every animation in the product pulls from here. */
export const motion = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  duration: { fast: 0.4, base: 0.6, slow: 0.8 },
  stagger: 0.08,
  /** Used by magnetic buttons and the phone tilt. */
  spring: { stiffness: 220, damping: 22, mass: 0.6 },
  /** Shared viewport config for scroll reveals. */
  viewport: { once: true, margin: "0px 0px -12% 0px" },
} as const;

/** Converts "#RRGGBB" to "R G B" so Tailwind can apply `/<alpha>` modifiers. */
export function hexToChannels(hex: string): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}
