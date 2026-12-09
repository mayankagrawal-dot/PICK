import { ArrowRight, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { PhoneMockup } from "./phone-mockup";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
      {/* Ambient color — gradients, not blur filters, so it costs nothing to paint. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 78% 38%, rgb(var(--c-lavender) / 0.35), transparent 70%), radial-gradient(40% 40% at 70% 70%, rgb(var(--c-lime) / 0.22), transparent 70%), radial-gradient(35% 35% at 8% 10%, rgb(var(--c-pink) / 0.14), transparent 70%)",
        }}
      />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-line/10 bg-surface/70 px-3.5 py-1.5 text-small font-medium text-muted shadow-xs backdrop-blur">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lime" />
              <span className="relative h-2 w-2 rounded-full bg-lime ring-1 ring-ink/30" />
            </span>
            The phone pickup tracker
          </p>

          <h1 id="hero-title" className="mt-7 font-display text-display-2xl text-ink">
            It&rsquo;s not how long.
            <br />
            It&rsquo;s how <em className="highlight highlight-draw">often</em>.
          </h1>

          <p className="mt-7 max-w-xl animate-fade-up text-body-lg text-muted [animation-delay:120ms]">
            Screen-time apps count the hours. PICK counts the urges: every time your hand drifts toward your
            phone, log it in one tap. Within days, the pattern behind your pickups — the hours, the triggers,
            the autopilot — comes into focus.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:220ms] sm:flex-row sm:items-center">
            <Button href="/app" variant="accent" size="lg" magnetic>
              Start tracking — free, no signup
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </Button>
            <Button href="/#how-it-works" variant="secondary" size="lg">
              See how it works
            </Button>
          </div>

          <p className="mt-8 flex animate-fade-up items-center gap-2 text-small text-muted [animation-delay:320ms]">
            <ShieldCheck aria-hidden className="h-4 w-4 shrink-0 text-ink" />
            No account. No tracking. Your data stays on your device.
          </p>
        </div>

        <div className="relative animate-fade-up [animation-delay:200ms]">
          <PhoneMockup />

          {/* Floating annotations */}
          <div
            aria-hidden
            className="absolute -left-2 top-[3%] hidden animate-float rounded-2xl border border-line/10 bg-surface/90 px-4 py-3 shadow-md backdrop-blur [animation-delay:-2s] sm:block lg:-left-10"
          >
            <div className="flex items-center gap-2 text-micro font-semibold uppercase text-muted">
              <Clock3 className="h-3.5 w-3.5" /> Longest gap
            </div>
            <div className="mt-1 font-display text-[28px] leading-none text-ink">1h 42m</div>
          </div>
          <div
            aria-hidden
            className="absolute -right-2 bottom-[16%] hidden animate-float rounded-2xl bg-[#0E0E10] px-4 py-3 text-white shadow-lg [animation-delay:-4.5s] sm:block lg:-right-6"
          >
            <div className="flex items-center gap-2 text-micro font-semibold uppercase text-white/60">
              <Sparkles className="h-3.5 w-3.5 text-lime" /> Insight
            </div>
            <div className="mt-1 max-w-[190px] text-small leading-snug">
              Most checks follow <span className="text-lime">boredom</span>. Try a 90-second reset.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
