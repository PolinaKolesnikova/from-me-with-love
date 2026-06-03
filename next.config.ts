import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/from-me-with-love",
  assetPrefix: "/from-me-with-love",
};

export default nextConfig;