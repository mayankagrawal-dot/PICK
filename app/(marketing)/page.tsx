import type { Metadata } from "next";
import Link from "next/link";
import { Comparison } from "@/components/marketing/comparison";
import { DemoSection } from "@/components/marketing/demo-section";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { FeatureBento } from "@/components/marketing/feature-bento";
import { FinalCta } from "@/components/marketing/final-cta";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Manifesto } from "@/components/marketing/manifesto";
import { Problem } from "@/components/marketing/problem";
import { Reveal } from "@/components/motion/reveal";
import { Section, SectionHeading } from "@/components/ui/layout";
import { faqs } from "@/lib/faq";
import { JsonLd, organizationLd, pageMetadata, webApplicationLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
});

// FAQPage schema lives on /faq only (Google: mark up repeated FAQs once).
const homeFaqs = faqs.slice(0, 6);

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationLd(), webApplicationLd()]} />
      <Hero />
      <Problem />
      <HowItWorks />
      <FeatureBento />
      <DemoSection />
      <Manifesto />
      <Comparison />
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="faq"
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="italic text-muted">answered honestly.</span>
                </>
              }
              intro="The short version: free, private, no account. The long version is below."
            />
            <p className="mt-6 text-small text-muted">
              Still curious?{" "}
              <Link href="/faq" className="font-medium text-ink underline decoration-lime decoration-2 underline-offset-4">
                See every question
              </Link>
              .
            </p>
          </div>
          <Reveal>
            <FaqAccordion items={homeFaqs} />
          </Reveal>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
