import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  experimental: { inlineCss: true },
  images: {
    formats: ["image/webp"],
    qualities: [60, 72],
    deviceSizes: [420, 640, 828, 1080, 1440, 1920],
    imageSizes: [128, 256, 340],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    // The previous static site also answered to .html addresses.
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*.html", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      { source: "/:file(llms.txt|robots.txt)", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
    ];
  },
};
export default config;
