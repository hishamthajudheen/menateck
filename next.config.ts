
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],

  cacheComponents: false,

  // /download serves public/downloads/product_list.pdf at a short address.
  async rewrites() {
    return [{ source: "/download", destination: "/downloads/product_list.pdf" }];
  },

  // Remove partialPrefetching because it requires cacheComponents.

  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
