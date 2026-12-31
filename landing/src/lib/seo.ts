import type { Metadata } from "next";
import type { FaqItem } from "@/content/faq";
import { siteConfig } from "@/content/site-config";

// type alias (not interface) so it stays assignable to JsonLd's Record<string, unknown>
// — interfaces have no implicit index signature and would fail the type check
export type FaqPageSchema = {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: {
    "@type": "Question";
    name: string;
    acceptedAnswer: { "@type": "Answer"; text: string };
  }[];
};

/** Build a schema.org FAQPage JSON-LD block for the /faq page. */
export function buildFaqPageSchema(faqs: FaqItem[]): FaqPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      // JsonLd escapes `</` at serialization time; pre-escaping here would
      // leave literal backslashes in the parsed schema.
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

/** Static 1200×630 fallback social card (public/images/og-default.png). */
export const DEFAULT_OG_IMAGE = "/images/og-default.png";

type OpenGraphMetadata = NonNullable<Metadata["openGraph"]>;
type TwitterMetadata = NonNullable<Metadata["twitter"]>;

const defaultOgImage = {
  url: DEFAULT_OG_IMAGE,
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

/**
 * Build a complete openGraph object. Next.js replaces `openGraph` wholesale
 * when a page sets it, so siteName/locale/url/type must travel with every page.
 *
 * Pass `image: null` for routes that ship a colocated `opengraph-image` file
 * (an explicit `images` value would override the file).
 */
export function buildOpenGraph({
  title,
  description,
  path,
  type = "website",
  image = defaultOgImage,
  publishedTime,
  modifiedTime,
  authors,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: { url: string; width: number; height: number; alt: string } | null;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}): OpenGraphMetadata {
  const base = {
    title,
    description,
    url: path,
    siteName: siteConfig.name,
    locale: "en_US",
    ...(image ? { images: [image] } : {}),
  };
  if (type === "article") {
    return {
      ...base,
      type: "article",
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    };
  }
  return { ...base, type: "website" };
}

/**
 * Twitter card without `images` — Next mirrors the resolved Open Graph image
 * (including its dimensions and alt text) into twitter:image.
 */
export function buildTwitter({
  title,
  description,
}: {
  title: string;
  description: string;
}): TwitterMetadata {
  return {
    card: "summary_large_image",
    title,
    description,
  };
}

/** Organization JSON-LD for the root layout. */
export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/openzync-logo-dark.svg`,
    },
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.twitter,
      siteConfig.links.discord,
    ],
  };
}

/** WebSite JSON-LD for the root layout. */
export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };
}
