import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import { dark, hexToChannels, light, radii, shadows, typeScale, type Palette } from "./lib/design/tokens";

const kebab = (key: string) => key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const cssVar = (key: string) => `--c-${kebab(key)}`;

function paletteVars(palette: Palette) {
  return Object.fromEntries(Object.entries(palette).map(([k, v]) => [cssVar(k), hexToChannels(v)]));
}

const colors = Object.fromEntries(
  Object.keys(light).map((k) => [kebab(k), `rgb(var(${cssVar(k)}) / <alpha-value>)`])
);

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./content/**/*.mdx"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      fontSize: typeScale as unknown as Record<string, [string, { lineHeight: string; letterSpacing: string }]>,
      borderRadius: radii,
      boxShadow: shadows,
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      maxWidth: { page: "1200px", prose: "68ch" },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "grow-y": {
          from: { transform: "scaleY(0)" },
          to: { transform: "scaleY(1)" },
        },
        ripple: {
          from: { transform: "scale(0.6)", opacity: "0.55" },
          to: { transform: "scale(2.6)", opacity: "0" },
        },
      },
      animation: {
        "grow-y": "grow-y 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        ripple: "ripple 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": { ...paletteVars(light), colorScheme: "light" },
        ':root[data-theme="dark"]': { ...paletteVars(dark), colorScheme: "dark" },
        "@media (prefers-color-scheme: dark)": {
          ':root:not([data-theme="light"])': { ...paletteVars(dark), colorScheme: "dark" },
        },
      });
    }),
  ],
};

export default config;
