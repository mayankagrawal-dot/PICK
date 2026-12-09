import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { PageHeader } from "@/components/marketing/page-header";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { faqs } from "@/lib/faq";
import { breadcrumbLd, faqPageLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Phone Pickup Tracker FAQ — Privacy, Pricing & How PICK Works",
  description:
    "Answers about PICK, the free phone pickup tracker: is it free, where your data lives, how it differs from Screen Time, and what a healthy pickup count is.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[faqPageLd(faqs), breadcrumbLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])]}
      />
      <Container className="pb-24 pt-36 sm:pb-32 sm:pt-44">
        <PageHeader
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="italic text-muted">answered honestly.</span>
            </>
          }
          intro="Free, private, no account — and a few more things worth knowing before your first pickup."
        />
        <div className="mt-14 max-w-4xl">
          <FaqAccordion items={faqs} defaultOpen={0} headingLevel={2} />
        </div>
        <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href="/app" variant="accent" size="lg">
            Start tracking — free <ArrowRight aria-hidden className="h-4 w-4" />
          </Button>
          <p className="text-small text-muted">
            Want the research?{" "}
            <Link href="/blog" className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">
              Read the blog
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
