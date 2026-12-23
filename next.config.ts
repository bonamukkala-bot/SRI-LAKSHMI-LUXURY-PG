import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
