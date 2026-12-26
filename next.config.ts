import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PostHog goes through our own domain so ad blockers don't drop it. The
  // static and array rules must come before the catch-all.
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  // PostHog API paths end with a slash (/e/, /flags/); without this each one
  // costs a 308 round trip.
  skipTrailingSlashRedirect: true,
  /* config options here */
  reactCompiler: true,
  // Since Next 16.5 `next dev` writes AGENTS.md (dev only); agent rules live in CLAUDE.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
