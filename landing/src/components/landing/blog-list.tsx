"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@openzync/design-system";
import { blogCategories, type BlogCategory } from "@/content/blog";

export interface BlogListItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
}

/** ISO date → dotted dateline (2026.10.11), the instrument-log format. */
function dateline(iso: string): string {
  const [year, month, day] = iso.split("-");
  return year && month && day ? `${year}.${month}.${day}` : iso;
}

/**
 * Blog index list with a client-side category filter. Receives server-parsed
 * post metadata so the page itself stays a server component.
 */
export function BlogList({ posts }: { posts: BlogListItem[] }) {
  const [category, setCategory] = useState<BlogCategory | null>(null);
  const visible = category ? posts.filter((p) => p.category === category) : posts;

  return (
    <>
      <div role="group" aria-label="Filter posts by category" className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory(null)}
          aria-pressed={category === null}
          className="border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:text-text aria-pressed:border-signal aria-pressed:text-signal"
        >
          All
        </button>
        {blogCategories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setCategory(category === cat.key ? null : cat.key)}
            aria-pressed={category === cat.key}
            className="border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:text-text aria-pressed:border-signal aria-pressed:text-signal"
          >
            {cat.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="border-y border-line py-10 text-center font-mono text-sm text-dim">
          no entries in this category
        </p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {visible.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 py-5 transition-colors hover:bg-surface-800 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs text-dim sm:pt-1">
                  {dateline(post.date)}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display font-medium text-text transition-colors group-hover:text-signal">
                      {post.title}
                    </h2>
                    {post.category && (
                      <Badge variant="info" size="sm" showDot={false}>
                        {post.category}
                      </Badge>
                    )}
                  </div>
                  <span className="mt-1.5 line-clamp-2 block text-sm text-muted">
                    {post.excerpt}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
