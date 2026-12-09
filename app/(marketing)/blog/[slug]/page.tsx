import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { formatDate, getAllPosts, getPost, getSlugs } from "@/lib/blog";
import { articleLd, breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs().map((slug) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.meta.seoTitle ?? post.meta.title,
    description: post.meta.description,
    path: `/blog/${slug}`,
    keywords: post.meta.keywords,
    type: "article",
    publishedTime: post.meta.date,
    image: { url: `/og/blog/${slug}`, alt: post.meta.title },
  });
}

export default async function BlogPost({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { Content, meta } = post;
  const related = (await getAllPosts()).filter((p) => p.slug !== slug);

  return (
    <>
      <JsonLd
        data={[
          articleLd({ ...meta, slug, wordCount: post.wordCount }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: meta.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <article className="pb-20 pt-32 sm:pt-40">
        <Container>
          <header className="mx-auto max-w-prose">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-small text-muted">
                <li>
                  <Link href="/" className="hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/blog" className="hover:text-ink">
                    Blog
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 font-display text-display-lg text-ink">{meta.title}</h1>
            <p className="mt-6 text-body-lg text-muted">{meta.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line/10 py-4 text-small text-muted">
              <span>By the PICK team</span>
              <span aria-hidden>·</span>
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>

          <div className="prose-pick mx-auto mt-12">
            <Content />
          </div>

          {/* In-article CTA → the app (internal link) */}
          <aside
            aria-label="Try PICK"
            className="mx-auto mt-20 max-w-prose rounded-2xl bg-lime p-8 text-[#0E0E10] shadow-md sm:p-10"
          >
            <p className="font-display text-display-md">Curious what your number is?</p>
            <p className="mt-3 text-body text-[#0E0E10]/75">
              Log every urge for a day with PICK — free, no signup, and nothing leaves your device.
            </p>
            <Button href="/app" size="lg" className="mt-6 !bg-[#0E0E10] !text-[#F4F1EA]">
              Open the tracker <ArrowRight aria-hidden className="h-4 w-4" />
            </Button>
          </aside>

          {related.length > 0 && (
            <nav aria-labelledby="related-title" className="mx-auto mt-20 max-w-prose">
              <h2 id="related-title" className="text-micro font-semibold uppercase text-muted">
                Keep reading
              </h2>
              <ul className="mt-5 divide-y divide-line/10 border-y border-line/10">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group flex items-center justify-between gap-6 py-5 text-body-lg font-medium text-ink"
                    >
                      {p.meta.title}
                      <ArrowRight
                        aria-hidden
                        className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="mt-6 inline-flex items-center gap-1.5 text-small font-medium text-muted hover:text-ink">
                <ArrowLeft aria-hidden className="h-4 w-4" /> All articles
              </Link>
            </nav>
          )}
        </Container>
      </article>
    </>
  );
}
