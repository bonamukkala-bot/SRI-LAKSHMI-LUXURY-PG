import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
