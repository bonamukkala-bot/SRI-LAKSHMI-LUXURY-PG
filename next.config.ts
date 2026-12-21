import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: process.cwd() },
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
