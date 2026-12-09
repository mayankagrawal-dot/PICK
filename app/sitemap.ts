import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const latest = posts[0]?.meta.date ?? new Date().toISOString().slice(0, 10);

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1, lastModified: latest },
    { url: absoluteUrl("/app"), changeFrequency: "monthly", priority: 0.9, lastModified: latest },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.8, lastModified: latest },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.6, lastModified: latest },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.5, lastModified: latest },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.3, lastModified: latest },
  ];

  return [
    ...pages,
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.meta.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
