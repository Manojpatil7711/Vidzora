import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {\n    return [\n      { source: "/tools/image-size-reducer", destination: "/tools/compress-image-to-50kb", permanent: true },\n      { source: "/tools/video-thumbnail-extractor", destination: "/tools/video-thumbnail-maker", permanent: true },\n      { source: "/tools/video-metadata", destination: "/tools/video-metadata-viewer", permanent: true },\n      { source: "/tools/video-gif-creator", destination: "/tools/video-to-gif", permanent: true },\n    ];\n  },\n  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default nextConfig;
