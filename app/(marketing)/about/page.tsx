import { ArrowRight, EyeOff, Feather, HandHeart, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About PICK — A Mindful Phone Use App Built on Awareness",
  description:
    "Why we built PICK, a free phone pickup tracker: awareness over restriction, privacy by default, and zero shame. Here's what PICK is — and what it isn't.",
  path: "/about",
});

const principles = [
  {
    icon: Lightbulb,
    title: "Awareness over restriction",
    body: "Blockers treat the symptom and invite workarounds. Noticing the urge — every single time — changes the habit from the inside.",
  },
  {
    icon: EyeOff,
    title: "Private by default",
    body: "No account, no servers holding your data, no analytics watching you. Your pickups live in your browser and nowhere else.",
  },
  {
    icon: HandHeart,
    title: "Zero shame",
    body: "Over your goal today? That's data, not a verdict. PICK never scolds, diagnoses or guilt-trips. It notices with you.",
  },
  {
    icon: Feather,
    title: "Calm by design",
    body: "No infinite feeds, no streak-anxiety notifications, no dark patterns. A tool for paying less attention to your phone shouldn't demand more of it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <Container className="pb-24 pt-36 sm:pb-32 sm:pt-44">
        <PageHeader
          eyebrow="About PICK"
          title={
            <>
              We built PICK for the <span className="italic text-muted">ten-second check.</span>
            </>
          }
          intro="Not the two-hour scroll — the quick glance you don't remember making. Multiply it by a hundred and it quietly shapes your whole day."
        />

        <div className="prose-pick mt-16">
          <h2>Why frequency, not just hours</h2>
          <p>
            Most phone-habit tools measure duration. That&rsquo;s a fair question, but it misses something: forty
            one-minute check-ins and one forty-minute video call look the same on a screen-time chart. They feel
            completely different. One is a choice. The other is a reflex.
          </p>
          <p>
            PICK measures the reflex. Each time you feel the pull, you log it — one tap or the <kbd>Space</kbd> key.
            That tiny act of noticing is the intervention. Over a few days, your{" "}
            <Link href="/#features">Urge Map, triggers and intentionality score</Link> show you exactly where autopilot
            takes over, so you can decide what to do about it.
          </p>

          <h2>What PICK isn&rsquo;t</h2>
          <p>
            PICK is an awareness tool, not a medical product. It doesn&rsquo;t diagnose phone addiction (which
            isn&rsquo;t a formal clinical diagnosis anyway) and it doesn&rsquo;t replace professional support. It also
            can&rsquo;t see your real phone unlocks — a website simply has no access to that, and we wouldn&rsquo;t
            want it to. You log each urge yourself. That&rsquo;s the point.
          </p>
          <p>
            Want the research behind all this? Start with{" "}
            <Link href="/blog/phone-pickups-vs-screen-time">Phone Pickups vs Screen Time</Link> — including the parts
            that don&rsquo;t flatter us.
          </p>
        </div>

        <h2 className="mt-20 font-display text-display-lg text-ink">What we believe</h2>
        <RevealGroup as="ul" className="mt-10 grid gap-5 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title, body }) => (
            <RevealItem as="li" key={title} className="rounded-2xl border border-line/10 bg-surface p-7 shadow-sm">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-[#0E0E10]">
                <Icon aria-hidden className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[1.25rem] font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-body text-muted">{body}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-20 flex flex-col items-start gap-6 rounded-2xl border border-line/10 bg-surface p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <p className="font-display text-display-md text-ink">Open by design.</p>
            <p className="mt-2 max-w-lg text-body text-muted">
              PICK&rsquo;s code is public on GitHub, so you can check every claim on this page for yourself.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/app" variant="accent">
              Open PICK <ArrowRight aria-hidden className="h-4 w-4" />
            </Button>
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-full border border-line/15 bg-surface px-5 text-small font-medium text-ink shadow-xs transition-colors hover:border-line/30"
            >
              View the code
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}
