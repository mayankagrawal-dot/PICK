import { ImageResponse } from "next/og";
import { dark, light } from "./design/tokens";

export const ogSize = { width: 1200, height: 630 };

/** Fetches just the glyphs we need from Google Fonts at build time. */
async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** The brand OG card: cream ground, serif headline, lime highlight, PICK mark. */
export async function renderOgImage({ title, kicker }: { title: string; kicker: string }) {
  const font = await loadGoogleFont("Instrument Serif", `${title}${kicker}PICK.0123456789`);
  const fontSize = title.length > 70 ? 64 : title.length > 40 ? 76 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: light.bg,
          backgroundImage: `radial-gradient(circle at 92% 8%, ${light.lavender}AA, transparent 45%), radial-gradient(circle at 80% 100%, ${light.lime}99, transparent 40%)`,
          color: light.ink,
          fontFamily: font ? "Instrument Serif" : "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", position: "relative", width: 56, height: 56 }}>
            <div style={{ position: "absolute", left: 0, top: 6, width: 50, height: 50, borderRadius: 15, background: dark.bg }} />
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: 20,
                height: 20,
                borderRadius: 999,
                background: light.lime,
                border: `4px solid ${light.bg}`,
              }}
            />
          </div>
          <div style={{ fontSize: 40, letterSpacing: -1, fontFamily: "sans-serif", fontWeight: 700 }}>PICK</div>
        </div>

        <div style={{ display: "flex", fontSize, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              background: light.lime,
              borderRadius: 999,
              padding: "10px 26px",
              fontSize: 30,
              fontFamily: "sans-serif",
            }}
          >
            {kicker}
          </div>
          <div style={{ fontSize: 30, fontStyle: "italic", color: light.muted }}>Notice the urge. Choose the next move.</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: font ? [{ name: "Instrument Serif", data: font, style: "normal", weight: 400 }] : undefined,
    }
  );
}
