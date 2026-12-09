import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/layout";
import { LogDemo, NoticeDemo, PatternDemo } from "./how-it-works-demos";

const steps: { n: string; title: string; body: string; demo: ReactNode }[] = [
  {
    n: "01",
    title: "Notice the urge",
    body: "That little itch to check — mid-sentence, mid-task, mid-elevator. You don't have to resist it. Just catch it.",
    demo: <NoticeDemo />,
  },
  {
    n: "02",
    title: "Log it in one tap",
    body: "Hit the button (or press Space). Add the trigger and whether it was on purpose, or skip — logging takes two seconds.",
    demo: <LogDemo />,
  },
  {
    n: "03",
    title: "See your pattern",
    body: "Your Urge Map shows when the pull peaks, what sets it off and how much of it is autopilot. Patterns you can see are patterns you can change.",
    demo: <PatternDemo />,
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading
        id="how-it-works"
        eyebrow="How it works"
        title={
          <>
            Three steps. <span className="italic text-muted">Zero willpower required.</span>
          </>
        }
        intro="PICK doesn't block apps or lecture you. It makes the invisible visible — then gets out of the way."
      />

      <RevealGroup as="ol" className="mt-16 grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <RevealItem as="li" key={step.n} className="flex flex-col rounded-2xl border border-line/10 bg-surface p-3 shadow-sm">
            <div className="h-56 rounded-xl bg-sunken/70 p-5">{step.demo}</div>
            <div className="px-3 pb-4 pt-6">
              <span className="font-display text-[1.75rem] italic leading-none text-muted">{step.n}</span>
              <h3 className="mt-3 text-[1.375rem] font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-body text-muted">{step.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
