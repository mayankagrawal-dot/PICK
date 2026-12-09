import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/layout";
import { pickupStat } from "@/lib/site";
import { ScrollLine } from "./scroll-line";

const beats = [
  {
    lead: "That's roughly once every five waking minutes.",
    body: "Not a binge. A drip. Each check feels too small to matter — which is exactly why nobody notices them.",
  },
  {
    lead: "Most checks are over in seconds.",
    body: (
      <>
        In one study that logged real phone use, 55% of sessions lasted under 30 seconds.
        <FootnoteRef n={2} />
      </>
    ),
  },
  {
    lead: "And we badly underestimate them.",
    body: (
      <>
        Participants guessed they used their phones 37 times a day. Their phones logged about 85.
        <FootnoteRef n={2} />
      </>
    ),
  },
  {
    lead: "Screen time can't see the pattern. PICK can.",
    body: "Hours tell you how much. Pickups tell you when, why and how automatically — the moments you can actually change.",
  },
];

function FootnoteRef({ n }: { n: number }) {
  return (
    <sup className="ml-0.5">
      <a
        href={`#fn-${n}`}
        aria-label={`Source ${n}`}
        className="rounded px-0.5 text-[0.7em] font-semibold text-lime underline-offset-2 hover:underline"
      >
        {n}
      </a>
    </sup>
  );
}

export function Problem() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="relative overflow-clip bg-[#0E0E10] py-24 text-[#F4F1EA] dark:border-y dark:border-white/10 dark:bg-[#141417] sm:py-32"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          {/* The number stays pinned while the story scrolls past it. */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="inline-flex items-center gap-2 text-micro font-semibold uppercase text-white/55">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lime" />
              The problem
            </p>
            <h2 id="problem-title" className="mt-6 font-display text-display-lg">
              Americans say they check their phones
            </h2>
            <p className="mt-2 font-display text-[clamp(6rem,4rem+12vw,13rem)] leading-[0.85] tracking-[-0.04em] text-lime">
              <CountUp value={pickupStat.value} />
            </p>
            <p className="mt-3 font-display text-display-md italic text-white/80">
              {pickupStat.label}.<FootnoteRef n={1} />
            </p>
          </div>

          <div className="relative pl-8 sm:pl-12">
            <ScrollLine />
            <ol className="space-y-20 sm:space-y-28 lg:py-[8vh]">
              {beats.map((beat, i) => (
                <Reveal as="li" key={i} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-8 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-lime ring-4 ring-[#0E0E10] dark:ring-[#141417] sm:-left-12"
                  />
                  <p className="font-display text-display-md text-white">{beat.lead}</p>
                  <p className="mt-4 max-w-md text-body-lg text-white/65">{beat.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <ol aria-label="Sources" className="mt-24 space-y-2 border-t border-white/10 pt-8 text-small text-white/55">
          <li id="fn-1">
            1.{" "}
            <a href={pickupStat.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
              {pickupStat.source}
            </a>{" "}
            Self-reported figure.
          </li>
          <li id="fn-2">
            2.{" "}
            <a
              href="https://doi.org/10.1371/journal.pone.0139004"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white"
            >
              Andrews, Ellis, Shaw &amp; Piwek, “Beyond Self-Report: Tools to Compare Estimated and Real-World
              Smartphone Use,” PLOS ONE (2015).
            </a>{" "}
            23 participants, two weeks of logged use.
          </li>
        </ol>
      </Container>
    </section>
  );
}
