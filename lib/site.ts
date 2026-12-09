/** Site-wide config: identity, URLs and navigation. */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  // Vercel sets this at build time to the project's production domain, so each
  // deployment (e.g. the "before" and "after" projects) gets correct canonicals.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

export const site = {
  name: "PICK",
  tagline: "Break the Autopilot",
  motto: "Notice the urge. Choose the next move.",
  url: resolveSiteUrl(),
  title: "PICK — Phone Pickup Tracker | Break the Habit of Checking Your Phone",
  description:
    "PICK is a free phone pickup tracker. Log every urge to check your phone, see your hourly Urge Map and break the habit. No signup; data stays on your device.",
  keywords: [
    "phone pickup tracker",
    "how many times do I check my phone",
    "phone addiction tracker",
    "reduce phone checking",
    "screen time alternative",
    "mindful phone use app",
    "break phone habit",
  ],
  repo: "https://github.com/mayankagrawal-dot/PICK",
  locale: "en_US",
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

export const mainNav = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
] as const;

export const footerNav = {
  Product: [
    { label: "Open PICK", href: "/app" },
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "PICK vs screen time", href: "/#compare" },
  ],
  Learn: [
    { label: "Blog", href: "/blog" },
    { label: "How often do you check?", href: "/blog/how-many-times-do-you-check-your-phone" },
    { label: "Pickups vs screen time", href: "/blog/phone-pickups-vs-screen-time" },
    { label: "12 ways to check less", href: "/blog/how-to-stop-checking-your-phone" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy", href: "/privacy" },
  ],
} as const;

/**
 * The headline statistic used on the landing page. Self-reported survey data,
 * so the copy always says "say they check", never "check".
 */
export const pickupStat = {
  value: 186,
  label: "times a day",
  source: "Reviews.org, “Cell Phone Usage Stats 2026” — survey of ~1,000 U.S. adults (December 2025).",
  sourceUrl: "https://www.reviews.org/mobile/cell-phone-addiction/",
} as const;
