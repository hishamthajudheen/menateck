
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],

  cacheComponents: false,

  // /download saves public/downloads/product_list.pdf instead of showing it in the tab.
  async rewrites() {
    return [{ source: "/download", destination: "/downloads/product_list.pdf" }];
  },
  async headers() {
    return [
      {
        source: "/download",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="Menateck-Product-List.pdf"' }],
      },
    ];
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
