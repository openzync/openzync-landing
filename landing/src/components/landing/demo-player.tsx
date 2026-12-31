"use client";

import { useEffect, useRef, useState } from "react";
import { cn, MonoMeta } from "@openzync/design-system";
import {
  DEFAULT_DEMO_VIDEO_ID,
  VIDEO_BASE_URL,
  demoVideos,
} from "@/content/demo-videos";
import { trackDemoPlay } from "@/lib/analytics/events";

const defaultVideo =
  demoVideos.find((video) => video.id === DEFAULT_DEMO_VIDEO_ID) ??
  demoVideos[0];

/** "#<slug>" deep link → that video id; anything else → the featured default. */
function resolveHashId(): string {
  const slug = window.location.hash.replace(/^#/, "");
  return demoVideos.some((video) => video.id === slug)
    ? slug
    : DEFAULT_DEMO_VIDEO_ID;
}

/**
 * Demo showcase: one featured player (native controls, no autoplay on load)
 * plus a card grid for every film. Selecting a non-active card swaps the
 * featured video, scrolls it into view, and starts playback after render.
 */
export function DemoPlayer() {
  const [activeId, setActiveId] = useState(DEFAULT_DEMO_VIDEO_ID);
  const active =
    demoVideos.find((video) => video.id === activeId) ?? defaultVideo;
  const videoRef = useRef<HTMLVideoElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const pendingPlayRef = useRef(false);

  // Play only when a card click set pendingPlayRef — never on initial mount.
  useEffect(() => {
    if (!pendingPlayRef.current) return;
    pendingPlayRef.current = false;
    void videoRef.current?.play()?.catch((error: unknown) => {
      // Switching videos quickly aborts the pending play(); that rejection is
      // expected noise. Other failures leave the poster + native controls so
      // the viewer can press play themselves.
      if (error instanceof DOMException && error.name === "AbortError") return;
    });
  }, [active.id]);

  // Deep link on mount: load that film featured + paused (no play, no scroll).
  // Initial state is always DEFAULT_DEMO_VIDEO_ID, so compare against it directly.
  useEffect(() => {
    const id = resolveHashId();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount-only sync from window.location.hash; initial state stays SSR-safe
    if (id !== DEFAULT_DEMO_VIDEO_ID) setActiveId(id);
  }, []);

  // Back/forward or manual hash edit: re-feature the hashed film, paused,
  // and bring the player into view. Invalid/empty hash → featured default.
  useEffect(() => {
    const syncFromHash = () => {
      const id = resolveHashId();
      if (id === activeId) return;
      setActiveId(id);
      featuredRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [activeId]);

  const handleSelect = (id: string) => {
    if (id === activeId) return;
    trackDemoPlay(id);
    pendingPlayRef.current = true;
    setActiveId(id);
    featuredRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    // pushState fires no events, so the hash-sync effect above won't loop.
    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <div>
      <div ref={featuredRef} className="scroll-mt-28">
        <video
          key={active.id}
          ref={videoRef}
          className="aspect-video w-full border border-line bg-surface-950"
          controls
          playsInline
          preload="none"
          poster={active.poster}
          src={`${VIDEO_BASE_URL}/${active.fileName}`}
        />
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl font-medium text-text">
            {active.title}
          </h2>
          <MonoMeta>{active.durationLabel}</MonoMeta>
        </div>
        <p className="mt-2 max-w-2xl text-muted">{active.description}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoVideos.map((video) => {
          const isActive = video.id === activeId;
          return (
            <button
              key={video.id}
              type="button"
              onClick={() => handleSelect(video.id)}
              aria-current={isActive ? true : undefined}
              className={cn(
                "border border-line bg-surface-900 p-3 text-left transition-colors hover:bg-panel-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                isActive && "border-signal",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- poster is a local 640px frame grab; plain img matches footer logo usage */}
              <img
                src={video.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
              <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-text">
                  {video.title}
                </span>
                <span className="font-mono text-xs text-dim">
                  {video.durationLabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
