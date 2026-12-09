"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);
  const glass = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`relative mx-auto max-w-page transition-transform duration-500 ease-out ${
          scrolled ? "-translate-y-1" : ""
        }`}
      >
        {/* Glass layer fades/scales in on scroll — transform + opacity only. */}
        <div
          aria-hidden
          className={`absolute inset-0 rounded-2xl border border-line/10 bg-bg/75 shadow-md backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-500 ease-out ${
            glass ? "scale-100 opacity-100" : "scale-[1.015] opacity-0"
          }`}
        />
        <nav aria-label="Main" className="relative flex h-16 items-center justify-between gap-4 px-3 sm:px-4">
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-small font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button href="/app" size="sm" magnetic className="hidden sm:inline-flex">
              Open PICK
            </Button>
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] md:hidden"
            >
              {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="relative px-3 pb-4 md:hidden"
            >
              <ul className="flex flex-col border-t border-line/10 pt-3">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-3.5 text-body-lg font-medium text-ink hover:bg-ink/[0.04]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button href="/app" size="lg" variant="accent" className="mt-3 w-full">
                Open PICK
              </Button>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
