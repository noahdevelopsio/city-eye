import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'fl-cityeye-media.s3.amazonaws.com',
      },
    ],
  },
};

export default nextConfig;
