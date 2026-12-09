import { getPost, getSlugs } from "@/lib/blog";
import { renderOgImage } from "@/lib/og";

// Stable, statically generated OG image per post: /og/blog/<slug>
// (used by both the page metadata and the Article JSON-LD).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs().map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return new Response("Not found", { status: 404 });
  return renderOgImage({ title: post.meta.title, kicker: "The PICK Journal" });
}
