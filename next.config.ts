import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root — a stray lockfile higher up the drive otherwise
  // makes Turbopack guess the wrong root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
