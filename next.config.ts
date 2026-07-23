import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root — a stray lockfile higher up the drive otherwise
  // makes Turbopack guess the wrong root.
  turbopack: {
    root: __dirname,
  },
  images: {
    // Temporary placeholder photography is served from Unsplash (see
    // lib/images.ts). When the real product shoot lands — local files in
    // /public or a CDN — update or remove this pattern accordingly.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
