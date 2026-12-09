import type { Metadata } from "next";
import Link from "next/link";
import { Dashboard } from "@/components/app/dashboard";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Phone Pickup Tracker App — Log Every Urge | PICK",
  description:
    "Open PICK's free phone pickup tracker. Log each urge to check your phone in one tap, see your hourly Urge Map, streaks and 10-day trend. No signup needed.",
  path: "/app",
});

const guide = [
  {
    title: "Log first, judge never",
    body: "For the first two days, just log every urge — even the ones you act on. You're collecting a baseline, not keeping score. Most people are surprised by their number.",
  },
  {
    title: "Find your peak hour",
    body: "After a few days, your Urge Map shows when the pull is strongest. Pick that one hour and put your phone out of reach for it. Small, specific, repeatable.",
  },
  {
    title: "Grow the on-purpose share",
    body: "Your Intentionality score is the share of checks you made on purpose. You don't need fewer pickups to improve it — just more of them chosen, fewer on autopilot.",
  },
];

export default function AppPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tracker", path: "/app" }])} />
      {/* Server-rendered so the page has real content before the dashboard hydrates. */}
      <div className="mb-8 flex flex-col gap-2 sm:mb-10">
        <h1 className="font-display text-display-lg text-ink">Your pickup tracker</h1>
        <p className="max-w-2xl text-body text-muted">
          Log every urge to check your phone — tap the button or press <kbd>Space</kbd>. Your data stays in this
          browser. New here? <Link href="/#how-it-works" className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">See how PICK works</Link>.
        </p>
      </div>
      <Dashboard />

      {/* Server-rendered guide: useful on day one, and real indexable content. */}
      <section aria-labelledby="guide-title" className="mt-16 border-t border-line/10 pt-12">
        <h2 id="guide-title" className="font-display text-display-md text-ink">
          Getting the most out of your first week
        </h2>
        <ol className="mt-8 grid gap-8 text-body text-muted md:grid-cols-3">
          {guide.map((step, i) => (
            <li key={step.title}>
              <span className="font-display text-[1.5rem] italic text-muted">0{i + 1}</span>
              <h3 className="mt-2 font-semibold text-ink">{step.title}</h3>
              <p className="mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-small text-muted">
          Want the research behind the numbers? Read{" "}
          <Link href="/blog/how-many-times-do-you-check-your-phone" className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">
            how often people really check their phones
          </Link>{" "}
          and{" "}
          <Link href="/blog/how-to-stop-checking-your-phone" className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">
            12 science-backed ways to check less
          </Link>
          .
        </p>
      </section>
    </>
  );
}
