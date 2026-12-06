// ═══════════════════════════════════════════════════════════════════════════════
// OpenZync Landing — Release Spotlight Data
// ═══════════════════════════════════════════════════════════════════════════════

export interface Release {
  version: string;
  title: string;
  date: string;
  description: string;
  downloadUrl: string;
  image?: string;
}

export const latestRelease: Release = {
  version: "1.1.0",
  title: "OpenZync v1.1.0 — Simpler by Removal",
  date: "2026-12-06",
  description:
    "Simpler by removal: the organization layer is removed — everything is re-scoped from org to user, platform and system config writes are gone (configuration now goes through PATCH /v1/me/config only), member invites are email-only and land pending until approved, the registration approval mode is removed, and the Postgres graph tables are dropped. Requires SDK v1.1.0, MCP v1.1.0, and dashboard v1.1.0 — bump all three alongside the server.",
  downloadUrl: "https://github.com/openzync/openzync-core",
};
