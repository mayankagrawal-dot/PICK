import { ImageResponse } from "next/og";
import { dark, light } from "./design/tokens";

/**
 * Square PICK app icon as a PNG, for the PWA manifest, Apple touch icon and
 * the Organization logo. `maskable` adds the safe-zone padding Android needs.
 */
export function renderAppIcon(size: number, { maskable = false } = {}) {
  const pad = maskable ? size * 0.2 : size * 0.1;
  const tile = size - pad * 2;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: maskable ? dark.bg : light.bg,
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: tile,
            height: tile,
            borderRadius: maskable ? 0 : tile * 0.28,
            background: dark.bg,
          }}
        >
          <svg width={tile * 0.62} height={tile * 0.62} viewBox="0 0 24 24">
            <path
              d="M7 21V4.5h6a5.25 5.25 0 0 1 0 10.5H7"
              fill="none"
              stroke={light.bg}
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: tile * 0.12,
              right: tile * 0.12,
              width: tile * 0.24,
              height: tile * 0.24,
              borderRadius: 999,
              background: light.lime,
            }}
          />
        </div>
      </div>
    ),
    { width: size, height: size }
  );
}
