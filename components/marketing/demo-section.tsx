import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/layout";
import { DemoWidget } from "./demo-widget";

export function DemoSection() {
  return (
    <Section id="demo">
      <SectionHeading
        id="demo"
        eyebrow="Try it"
        align="center"
        title={
          <>
            Go on. <span className="italic text-muted">Pretend you just reached for your phone.</span>
          </>
        }
        intro="Each tap logs a pretend pickup at a realistic hour. Watch your demo Urge Map take shape — then imagine it with your real day."
      />
      <Reveal className="mt-14">
        <DemoWidget />
      </Reveal>
    </Section>
  );
}
