import type { Metadata } from "next";
import type { Faq } from "./faq";
import { absoluteUrl, site } from "./site";

/** Builds per-page metadata with canonical, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  image,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  /** Explicit OG/Twitter image path; omit to use the site-wide /opengraph-image. */
  image?: { url: string; alt: string };
}): Metadata {
  // A page-level openGraph object replaces (not merges) the root one, so the
  // site-wide card must be set explicitly or it disappears.
  const og = image ?? { url: "/opengraph-image", alt: "PICK — It's not how long. It's how often." };
  const images = [{ ...og, width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    keywords: keywords ?? [...site.keywords],
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      ...(publishedTime ? { publishedTime } : {}),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// ---------- JSON-LD ----------

type JsonLdObject = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  // Escape "<" so a string in the data can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const organizationLd = (): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/icons/512.png"),
  slogan: site.motto,
  sameAs: [site.repo],
});

export const webApplicationLd = (): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${site.url}/#app`,
  name: "PICK — Phone Pickup Tracker",
  url: absoluteUrl("/app"),
  description: site.description,
  applicationCategory: "HealthApplication",
  operatingSystem: "Any (runs in a modern web browser)",
  browserRequirements: "Requires JavaScript. Works offline once installed.",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "One-tap pickup logging with keyboard shortcut",
    "Hourly Urge Map",
    "10-day pickup trend against a daily goal",
    "Intentional vs autopilot tracking",
    "Streaks, insights and daily experiments",
    "25-minute phone-down focus sprint",
    "No account; data stays on your device",
  ],
  publisher: { "@id": `${site.url}/#organization` },
});

export const faqPageLd = (items: Faq[]): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const articleLd = (post: {
  title: string;
  description: string;
  slug: string;
  date: string;
  wordCount: number;
  keywords: string[];
}): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.description,
  url: absoluteUrl(`/blog/${post.slug}`),
  mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  image: absoluteUrl(`/og/blog/${post.slug}`),
  datePublished: post.date,
  dateModified: post.date,
  wordCount: post.wordCount,
  keywords: post.keywords.join(", "),
  inLanguage: "en",
  author: { "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@id": `${site.url}/#organization` },
});
