import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-12 font-display text-[clamp(5rem,4rem+6vw,9rem)] leading-none text-ink">404</p>
        <h1 className="mt-4 font-display text-display-md text-ink">This page wandered off.</h1>
        <p className="mt-3 text-body text-muted">Happens to the best of us. Let&rsquo;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="secondary">
            Go home
          </Button>
          <Button href="/app" variant="accent">
            Open PICK
          </Button>
        </div>
      </div>
    </main>
  );
}
