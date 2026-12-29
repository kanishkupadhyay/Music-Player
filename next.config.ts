import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/music",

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