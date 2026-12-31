import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, buildBreadcrumbSegments } from "@/components/landing/breadcrumbs";
import { caseStudies } from "@/content/case-studies";
import { audienceTabs } from "@/content/audience-tabs";
import { CtaSection } from "@/components/landing/cta-section";
import { buildOpenGraph, buildTwitter } from "@/lib/seo";
import {
  DataGrid,
  MonoMeta,
  SectionHeader,
  SectionShell,
} from "@openzync/design-system";

const title = "Use Cases";
const description =
  "Reference architectures and hypothetical scenarios for persistent, graph-based memory with OpenZync.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/use-cases" },
  openGraph: buildOpenGraph({ title, description, path: "/use-cases" }),
  twitter: buildTwitter({ title, description }),
};

/** The three seats that show up in the use cases below, routed to their first link. */
const AUDIENCE_ROUTES = audienceTabs.map((audience) => ({
  label: audience.label,
  detail: audience.heading,
  href: audience.links.find((l) => l.href.startsWith("/"))?.href ?? audience.links[0].href,
}));

/**
 * Use cases index — every reference architecture as an instrument cell with
 * mono category meta, plus a routing rail for the three seats that read them.
 */
export default function UseCasesPage() {
  const segments = buildBreadcrumbSegments("/use-cases");

  return (
    <>
      <section className="pt-36 pb-14 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumbs segments={segments} />
          <MonoMeta className="tracking-[0.08em] mb-4 block">
            INDEX — SCENARIOS · {String(caseStudies.length).padStart(2, "0")} ENTRIES
          </MonoMeta>
          <h1 className="font-display text-4xl font-medium text-text md:text-5xl">
            Use Cases
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            {caseStudies.length} reference architectures showing how persistent,
            graph-based memory changes what an agent can do — across sessions,
            tools, and teams. These are hypothetical scenarios, not customer
            case studies.
          </p>
        </div>
      </section>

      <SectionShell divider>
        <SectionHeader
          index="SCENARIOS"
          title="What teams build on persistent memory."
          lede="Each entry: the problem, a reference architecture, and the durable outcome it is designed for."
        />
        {caseStudies.length === 0 ? (
          <p className="mt-12 py-16 text-center text-muted">No reference architectures yet.</p>
        ) : (
          <DataGrid cols={2} className="mt-12">
            {caseStudies.map((cs) => (
              <Link key={cs.slug} href={`/use-cases/${cs.slug}`} className="block h-full">
                <DataGrid.Cell className="h-full transition-colors duration-150 hover:bg-panel-raised">
                  <MonoMeta>{cs.category}</MonoMeta>
                  <h3 className="mt-2 text-base font-semibold text-text">{cs.title}</h3>
                  <p className="mt-2 text-sm text-muted">{cs.excerpt}</p>
                  <span className="mt-4 inline-block font-mono text-xs text-signal">
                    Read the use case <span aria-hidden="true">→</span>
                  </span>
                </DataGrid.Cell>
              </Link>
            ))}
          </DataGrid>
        )}
      </SectionShell>

      <SectionShell divider>
        <SectionHeader
          index="ROUTING"
          title="Start from your seat."
          lede="Three entry points into the same memory layer."
        />
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {AUDIENCE_ROUTES.map((audience) => (
            <li key={audience.label}>
              <Link
                href={audience.href}
                className="flex flex-col gap-1 py-4 transition-colors hover:bg-panel-raised sm:flex-row sm:items-baseline sm:gap-8 sm:px-2"
              >
                <span className="w-full shrink-0 font-mono text-sm text-text sm:w-48">
                  {audience.label}
                </span>
                <span className="flex-1 text-muted">{audience.detail}</span>
                <span className="whitespace-nowrap font-mono text-sm text-signal-dim">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/features"
          className="mt-8 inline-flex items-center gap-1.5 font-mono text-sm text-signal transition-colors hover:text-signal-dim"
        >
          Feature index <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionShell>

      <CtaSection />
    </>
  );
}
