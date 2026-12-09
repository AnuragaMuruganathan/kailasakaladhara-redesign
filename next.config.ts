import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are pre-resized and compressed to WebP by scripts/optimize-images.mjs,
  // so the Vercel Image Optimization service (and its quota) is never used.
  images: { unoptimized: true },
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/:dir(img|media)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
