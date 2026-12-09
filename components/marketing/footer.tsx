import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { footerNav, site } from "@/lib/site";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 fill-current">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-line/10 bg-surface/50">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Link href="/" className="group/logo inline-flex items-center gap-2.5 rounded-md" aria-label="PICK — home">
              <LogoMark />
              <span className="text-[1.15rem] font-semibold tracking-[-0.04em]">PICK</span>
            </Link>
            <p className="mt-5 font-display text-display-md italic text-ink">{site.motto}</p>
            <p className="mt-4 text-small text-muted">
              A free phone pickup tracker. No account, no ads, no tracking — your data never leaves your device.
            </p>
          </div>

          {Object.entries(footerNav).map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h2 className="text-micro font-semibold uppercase text-muted">{heading}</h2>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-small text-ink/80 transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-small text-muted">
            © {new Date().getFullYear()} PICK · Made with intention.
          </p>
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full text-small text-muted transition-colors hover:text-ink"
          >
            <GitHubIcon />
            <span>PICK on GitHub</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
