import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Container } from "@/components/ui/layout";
import { formatDate, getAllPosts } from "@/lib/blog";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Phone Pickups, Screen Time & Mindful Phone Use | PICK",
  description:
    "Evidence-based guides on how often people check their phones, pickups vs screen time, and practical ways to break the phone-checking habit.",
  path: "/blog",
});

export default async function BlogIndex() {
  const posts = await getAllPosts();

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <Container className="pb-24 pt-36 sm:pb-32 sm:pt-44">
        <PageHeader
          eyebrow="The PICK Journal"
          title={
            <>
              Notes on noticing. <span className="italic text-muted">Every claim sourced.</span>
            </>
          }
          intro="What the studies actually say about phone checking — and what you can do about it this afternoon."
        />

        <RevealGroup as="ul" className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <RevealItem as="li" key={post.slug} className={i === 0 ? "md:col-span-2 lg:col-span-3" : ""}>
              <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-line/10 bg-surface p-7 shadow-sm transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-md sm:p-9">
                <div>
                  <p className="text-small text-muted">
                    <time dateTime={post.meta.date}>{formatDate(post.meta.date)}</time> · {post.readingMinutes} min read
                  </p>
                  <h2
                    className={`mt-4 font-display text-ink ${i === 0 ? "max-w-3xl text-display-lg" : "text-display-md"}`}
                  >
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                      {post.meta.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-2xl text-body text-muted">{post.meta.excerpt}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-small font-medium text-ink">
                  Read article
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </>
  );
}
