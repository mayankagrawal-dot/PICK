import type { MetadataRoute } from "next";
import { light } from "@/lib/design/tokens";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PICK — Phone Pickup Tracker",
    short_name: "PICK",
    description: site.description,
    id: "/app",
    start_url: "/app?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: light.bg,
    theme_color: light.bg,
    categories: ["health", "lifestyle", "productivity"],
    icons: [
      { src: "/icons/192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "Log a pickup",
        short_name: "Log",
        description: "Open PICK straight to the pickup logger",
        url: "/app?log=1",
        icons: [{ src: "/icons/192.png", sizes: "192x192" }],
      },
    ],
  };
}
