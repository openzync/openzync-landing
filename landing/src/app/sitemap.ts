import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllChangelogEntries } from "@/lib/changelog";
import { caseStudies } from "@/content/case-studies";
import { latestRelease } from "@/content/releases";

/**
 * Dynamic sitemap generation.
 * Includes all static routes and dynamic blog/changelog/use-cases entries.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  // Static pages and reference architectures have no per-entry date; the
  // latest release is the last site-wide content change.
  const siteUpdated = new Date(latestRelease.date);

  // Static routes with their change frequency and priority
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1.0, lastModified: siteUpdated },
    { url: `${baseUrl}/features`, changeFrequency: "monthly", priority: 0.9, lastModified: siteUpdated },
    { url: `${baseUrl}/demo`, changeFrequency: "monthly", priority: 0.7, lastModified: siteUpdated },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.9, lastModified: siteUpdated },
    { url: `${baseUrl}/security`, changeFrequency: "monthly", priority: 0.7, lastModified: siteUpdated },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8, lastModified: siteUpdated },
    { url: `${baseUrl}/changelog`, changeFrequency: "weekly", priority: 0.6, lastModified: siteUpdated },
    { url: `${baseUrl}/use-cases`, changeFrequency: "monthly", priority: 0.8, lastModified: siteUpdated },
    { url: `${baseUrl}/faq`, changeFrequency: "monthly", priority: 0.6, lastModified: siteUpdated },
    { url: `${baseUrl}/events`, changeFrequency: "monthly", priority: 0.6, lastModified: siteUpdated },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.6, lastModified: siteUpdated },
    { url: `${baseUrl}/privacy`, changeFrequency: "monthly", priority: 0.3, lastModified: siteUpdated },
    { url: `${baseUrl}/terms`, changeFrequency: "monthly", priority: 0.3, lastModified: siteUpdated },
  ];

  // Blog posts
  const blogPosts = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    lastModified: new Date(post.date),
  }));

  // Changelog entries
  const changelogEntries = getAllChangelogEntries().map((entry) => ({
    url: `${baseUrl}/changelog/${entry.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
    lastModified: new Date(entry.date),
  }));

  // Use cases
  const useCaseEntries = caseStudies.map((cs) => ({
    url: `${baseUrl}/use-cases/${cs.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: siteUpdated,
  }));

  return [...staticRoutes, ...blogPosts, ...changelogEntries, ...useCaseEntries];
}
