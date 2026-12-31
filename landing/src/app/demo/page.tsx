import type { Metadata } from "next";
import { Breadcrumbs, buildBreadcrumbSegments } from "@/components/landing/breadcrumbs";
import { CtaSection } from "@/components/landing/cta-section";
import { DemoPlayer } from "@/components/landing/demo-player";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";
import { MonoMeta } from "@openzync/design-system";

const demoDescription =
  "Watch OpenZync demo films — feature films across ingestion, enrichment, extraction, graph memory, and retrieval.";

export const metadata: Metadata = {
  title: "Demo",
  description: demoDescription,
  alternates: { canonical: "/demo" },
  openGraph: buildOpenGraph({ title: "Demo", description: demoDescription, path: "/demo" }),
  twitter: buildTwitter({ title: "Demo", description: demoDescription }),
};

const PAGE_DATELINE = "WATCH — DEMO FILMS";

/**
 * Demo page — short films for each surface of the memory layer. The featured
 * player and card grid are client state (see DemoPlayer); this page stays a
 * server component.
 */
export default function DemoPage() {
  const segments = buildBreadcrumbSegments("/demo");

  return (
    <>
      <section className="pt-36 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumbs segments={segments} />
          <MonoMeta className="tracking-[0.08em] mb-4 block">{PAGE_DATELINE}</MonoMeta>
          <h1 className="font-display text-4xl font-medium text-text md:text-5xl">
            See OpenZync in action
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Feature films on ingestion, enrichment, extraction, graph memory,
            and retrieval — pick one and press play.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <DemoPlayer />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
