import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/music",

  assetPrefix: "/music-static",

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;