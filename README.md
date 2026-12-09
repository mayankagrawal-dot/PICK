# PICK — Break the Autopilot

A free phone pickup tracker: log every urge to check your phone and see the pattern behind it. "It's not how long. It's how often."

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Deploy (Vercel)

```bash
vercel --prod
```

Canonical URLs, sitemap and OG images use Vercel's production domain automatically (`VERCEL_PROJECT_PRODUCTION_URL`). Override with `NEXT_PUBLIC_SITE_URL`.

## Structure

```
app/(marketing)/   landing (/), /blog, /about, /faq, /privacy — server-rendered
app/app/           /app — the tracker dashboard (client; data in localStorage)
app/og, app/icons  generated OG images and PWA icons
components/ui      Button, Card, Section, StatCard, BarChart…
components/motion  Reveal (CSS + one IntersectionObserver), CountUp, Magnetic, SpotlightCard, SmoothScroll
components/marketing, components/app   page sections and dashboard panels
lib/design/tokens.ts   design tokens: colors (light/dark), type scale, radii, shadows, motion
lib/stats.ts, lib/storage.ts   pickup maths and localStorage (unchanged keys)
content/blog/*.mdx     blog posts
public/sw.js           offline service worker
```

## Add a blog post

Create `content/blog/<slug>.mdx` starting with:

```js
export const meta = {
  title: "…",
  seoTitle: "optional shorter <title>",
  description: "140–160 chars",
  date: "2026-12-09",
  keywords: ["…"],
  excerpt: "…",
};
```

Then write Markdown with `##`/`###` headings (no `#` — the page renders the H1). It automatically gets a page, sitemap entry, OG image (`/og/blog/<slug>`) and Article schema. Avoid raw `<`, `{`, `}` in prose (MDX).

## Privacy

No accounts, analytics, ads or cookies. Pickups live only in the browser's localStorage.
