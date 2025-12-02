import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "moneylover.me",
      },
    ],
  },
};

export default nextConfig;
