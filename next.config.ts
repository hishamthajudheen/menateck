import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets a phone on the same Wi-Fi use the dev server's Network address. Without this, Next blocks the dev
  // connection that hydrates the page, so search, the menu and the marquee do nothing on the phone.
  // Dev only (no effect on a production build). Covers the usual home/office router ranges.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname, // a stray package-lock.json in the home folder confuses root detection
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
