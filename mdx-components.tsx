import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ReactNode } from "react";

/** Plain-text slug for heading anchors, so every H2/H3 is deep-linkable. */
export function slugify(node: ReactNode): string {
  const text = Array.isArray(node) ? node.map((n) => (typeof n === "string" ? n : "")).join("") : String(node ?? "");
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => <h2 id={slugify(children)}>{children}</h2>,
    h3: ({ children }) => <h3 id={slugify(children)}>{children}</h3>,
    a: ({ href = "", children }) =>
      href.startsWith("/") ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),
    table: ({ children }) => (
      <div className="table-wrap" role="region" aria-label="Table" tabIndex={0}>
        <table>{children}</table>
      </div>
    ),
    ...components,
  };
}
