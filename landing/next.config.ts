import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Workspace root is openzync-landing (node_modules + workspaces live there).
// Without this, Turbopack can pick an unrelated parent lockfile as the root.
const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: { root: workspaceRoot },
  pageExtensions: ["ts", "tsx", "mdx"],
  // design-system is consumed straight from TypeScript source (no dist) —
  // Next must compile it as part of the landing build.
  transpilePackages: ["@openzync/design-system"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
