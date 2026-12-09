import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "PICK — It's not how long. It's how often. A free phone pickup tracker.";
export const size = ogSize;
export const contentType = "image/png";

export default function OgImage() {
  return renderOgImage({ title: "It’s not how long. It’s how often.", kicker: "Free phone pickup tracker" });
}
