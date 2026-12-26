import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Since Next 16.5 `next dev` writes AGENTS.md (dev only); agent rules live in CLAUDE.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
