"use client";

import type { Ga4Event, Ga4EventParams } from "./types";

type GtagWindow = typeof window & {
  gtag?: (...args: unknown[]) => void;
};

export function trackEvent(eventName: Ga4Event, params?: Ga4EventParams): void {
  if (typeof window === "undefined") return;
  // /ga-init.js defines window.gtag and pushes into dataLayer — same queue
  // GA's own gtag.js consumes. @next/third-parties' sendGAEvent is not loaded.
  (window as GtagWindow).gtag?.("event", eventName, params ?? {});
}

export function trackCtaClick(name: string, location: string): void {
  trackEvent("cta_click", { cta_name: name, cta_location: location });
}

export function trackSocialClick(platform: string): void {
  trackEvent("social_click", { social_platform: platform });
}

/** Normalize a docs URL or path to the docs-relative path used by doc_click. */
function normalizeDocPath(href: string): string {
  try {
    const url = new URL(href, "https://docs.openzync.tech/en/latest/");
    return url.pathname.replace(/^\/en\/latest/, "") || "/";
  } catch {
    return href;
  }
}

export function trackDocClick(path: string): void {
  trackEvent("doc_click", { doc_path: normalizeDocPath(path) });
}

export function trackDemoPlay(videoId: string): void {
  trackEvent("demo_play", { demo_video_id: videoId });
}

export function trackContactSubmit(topic: string): void {
  trackEvent("contact_submit", { contact_topic: topic });
}
