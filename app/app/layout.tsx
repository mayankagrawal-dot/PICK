import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/layout";
import { site } from "@/lib/site";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/10 bg-bg/80 backdrop-blur-xl">
        <Container>
          <nav aria-label="App" className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Logo />
              <span className="hidden text-small text-muted md:inline">{site.motto}</span>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-small font-medium text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink sm:inline-flex"
              >
                <ArrowLeft aria-hidden className="h-4 w-4" /> About PICK
              </Link>
              <ThemeToggle />
            </div>
          </nav>
        </Container>
      </header>
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="pb-32 pt-8 sm:pb-20 sm:pt-10">{children}</Container>
      </main>
    </>
  );
}
