import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Kök layout app/[lang] altında olduğu için eşleşmeyen adreslere özel 404
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [{ source: "/", destination: "/tr", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
