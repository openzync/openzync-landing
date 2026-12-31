import type { Metadata } from "next";
import { Breadcrumbs, buildBreadcrumbSegments } from "@/components/landing/breadcrumbs";
import { BlogList, type BlogListItem } from "@/components/landing/blog-list";
import { MonoMeta } from "@openzync/design-system";
import { getAllBlogPosts } from "@/lib/blog";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";

const blogDescription =
  "Latest news, engineering deep-dives, tutorials, and community updates from OpenZync.";

export const metadata: Metadata = {
  title: "Blog",
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: buildOpenGraph({ title: "Blog", description: blogDescription, path: "/blog" }),
  twitter: buildTwitter({ title: "Blog", description: blogDescription }),
};

/** ISO date → dotted dateline (2026.10.11), the instrument-log format. */
function dateline(iso: string): string {
  const [year, month, day] = iso.split("-");
  return year && month && day ? `${year}.${month}.${day}` : iso;
}

/**
 * Blog index — the engineering log: hairline rows, mono date column,
 * category badge, hover lift via background only.
 */
export default function BlogPage() {
  const posts = getAllBlogPosts();
  const segments = buildBreadcrumbSegments("/blog");
  const listItems: BlogListItem[] = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    excerpt: post.excerpt,
    category: post.category,
  }));

  return (
    <div className="pt-36 pb-20">
      <div className="mx-auto max-w-4xl px-6">
        <Breadcrumbs segments={segments} />

        <header className="mb-12">
          <MonoMeta className="mb-4 block">
            {posts.length > 0
              ? `${posts.length} entries — latest ${dateline(posts[0].date)}`
              : "engineering log — empty"}
          </MonoMeta>
          <h1 className="text-4xl md:text-5xl font-display font-medium text-text">Blog</h1>
          <p className="mt-4 max-w-xl text-muted">
            Engineering deep-dives, release announcements, and community notes from the
            OpenZync team.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="border-y border-line py-10 text-center font-mono text-sm text-dim">
            no entries in the log — check back soon
          </p>
        ) : (
          <BlogList posts={listItems} />
        )}
      </div>
    </div>
  );
}
