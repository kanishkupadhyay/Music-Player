import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // images: {
  //   domains: ["images.unsplash.com", "a10.gaanacdn.com", 'i1.sndcdn.com', 'media.wonderlandmagazine.com'],
  // },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // allow any domain
        port: "",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
        ],
      },
      {
        source: "/artists/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
