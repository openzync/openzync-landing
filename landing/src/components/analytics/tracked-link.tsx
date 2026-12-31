"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { trackCtaClick, trackDocClick } from "@/lib/analytics/events";

interface TrackedLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  /** Emits `cta_click` with these values on click. */
  ctaName?: string;
  ctaLocation?: string;
  /** Emits `doc_click` with this path on click. */
  docPath?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

/**
 * Link that fires the funnel events a server component cannot attach itself.
 * External URLs render a plain <a>; internal paths go through next/link.
 */
export function TrackedLink({
  href,
  className,
  children,
  ctaName,
  ctaLocation,
  docPath,
  target,
  rel,
  "aria-label": ariaLabel,
}: TrackedLinkProps) {
  const handleClick = () => {
    if (ctaName && ctaLocation) trackCtaClick(ctaName, ctaLocation);
    if (docPath) trackDocClick(docPath);
  };

  if (/^(https?:\/\/|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={className}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
