import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

/**
 * MDX blog. Every `content/blog/<slug>.mdx` file is a post — drop a file in
 * and it gets a page, a sitemap entry, an OG image and Article schema.
 * Each file starts with `export const meta = { title, description, date, keywords, excerpt }`.
 */

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  title: string;
  /** Optional shorter <title> for search results (the H1 always uses `title`). */
  seoTitle?: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  keywords: string[];
  excerpt: string;
}

export interface Post {
  slug: string;
  meta: PostMeta;
  wordCount: number;
  readingMinutes: number;
}

export function getSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .sort();
}

/** Counts prose words: drops the meta export, the Sources list, URLs and Markdown syntax. */
function countWords(raw: string): number {
  const body = raw
    .replace(/^export const meta[\s\S]*?\n\};?\s*\n/, "")
    .split(/\n## Sources\b/)[0]
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[#>*_`|\-[\]]/g, " ");
  return body.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
}

async function loadModule(slug: string): Promise<{ meta: PostMeta; default: ComponentType }> {
  return import(`@/content/blog/${slug}.mdx`);
}

export async function getPost(slug: string): Promise<(Post & { Content: ComponentType }) | null> {
  if (!getSlugs().includes(slug)) return null;
  const mod = await loadModule(slug);
  const wordCount = countWords(fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8"));
  return {
    slug,
    meta: mod.meta,
    Content: mod.default,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 230)),
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const posts = await Promise.all(getSlugs().map((slug) => getPost(slug)));
  return posts
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map(({ Content: _content, ...post }) => post)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.slug.localeCompare(b.slug));
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
