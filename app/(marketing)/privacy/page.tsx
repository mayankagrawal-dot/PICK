import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { Container } from "@/components/ui/layout";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy — Your Pickups Never Leave Your Device | PICK",
  description:
    "PICK's privacy policy in plain English: no account, no analytics, no ads, no cookies. Your phone pickup data is stored only in your own browser.",
  path: "/privacy",
});

const UPDATED = "December 9, 2026";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <Container className="pb-24 pt-36 sm:pb-32 sm:pt-44">
        <PageHeader
          eyebrow="Privacy"
          title={
            <>
              Your pickups are <span className="italic text-muted">yours.</span>
            </>
          }
          intro="The short version: PICK has no accounts, no analytics, no ads and no cookies. Everything you log stays in your own browser."
        />

        <div className="prose-pick mt-14">
          <p className="text-small text-muted">Last updated: {UPDATED}</p>

          <h2>What PICK stores, and where</h2>
          <p>
            When you use the <Link href="/app">tracker</Link>, PICK saves your pickups (time, trigger, and whether it
            was intentional) and your focus sprints in your browser&rsquo;s <strong>local storage</strong>. If you
            switch between light and dark mode, that preference is stored there too. This data stays on your device. It
            is never sent to us or to anyone else, and we have no way to see it.
          </p>

          <h2>What we don&rsquo;t do</h2>
          <ul>
            <li>No accounts, sign-ups, emails or passwords.</li>
            <li>No analytics, tracking pixels, fingerprinting or session recording.</li>
            <li>No advertising, and no selling or sharing of data — there&rsquo;s nothing to sell.</li>
            <li>No cookies.</li>
            <li>
              No third-party font requests: fonts are bundled with the site, so your browser never contacts a font
              provider.
            </li>
          </ul>

          <h2>Hosting</h2>
          <p>
            PICK is hosted on Vercel. Like any web host, Vercel processes standard technical information needed to
            deliver pages and keep the service secure — such as your IP address, browser type and the pages requested —
            in its server logs. PICK does not use that information to identify or profile you.
          </p>

          <h2>Offline support</h2>
          <p>
            PICK uses a service worker to cache pages on your device so the tracker keeps working without a
            connection. The cache contains only the website&rsquo;s own files, not your pickup data.
          </p>

          <h2>Deleting your data</h2>
          <p>
            Use <strong>Reset all data</strong> at the bottom of the tracker, or clear this site&rsquo;s data in your
            browser settings. Either way, it&rsquo;s gone for good — we keep no copy because we never had one.
          </p>

          <h2>Changes and contact</h2>
          <p>
            If this policy changes, we&rsquo;ll update the date above. Questions? Open an issue on{" "}
            <a href={site.repo} target="_blank" rel="noopener noreferrer">
              PICK&rsquo;s GitHub repository
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
