import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-24 sm:pb-32">
      <Container>
        <Reveal className="relative overflow-hidden rounded-2xl bg-lime px-6 py-16 text-[#0E0E10] shadow-lg sm:px-14 sm:py-24">
          {/* Concentric "urge" rings, echoing the logo dot. */}
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] sm:-right-10">
            {[1, 0.72, 0.46].map((s) => (
              <span
                key={s}
                className="absolute inset-0 rounded-full border-2 border-[#0E0E10]/10"
                style={{ transform: `scale(${s})` }}
              />
            ))}
            <span className="absolute inset-[38%] rounded-full bg-[#0E0E10]" />
          </div>

          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="font-display text-display-xl">
              Your next pickup is a choice. <span className="italic">Make it one.</span>
            </h2>
            <p className="mt-6 max-w-lg text-body-lg text-[#0E0E10]/75">
              Start logging in five seconds. No account, no email, no catch — just you, noticing.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="/app" size="lg" magnetic className="!bg-[#0E0E10] !text-[#F4F1EA] hover:!bg-[#0E0E10]/90">
                Start tracking — free, no signup
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Button>
              <p className="text-small font-medium text-[#0E0E10]/70">Free forever · Works offline · 100% private</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
