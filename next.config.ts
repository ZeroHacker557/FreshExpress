import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The root layout lives at app/[locale]/layout.tsx, so URLs that never reach
  // a locale segment need a not-found route that owns its own <html>/<body>.
  experimental: { globalNotFound: true },
  // `/` has no locale of its own — send it to the default one.
  async redirects() {
    return [{ source: "/", destination: "/uz", permanent: false }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // PLACEHOLDER hosts — remove once real product photography lives in /public.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
