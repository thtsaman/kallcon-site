import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    serverActions: {
      allowedOrigins: ["kallcon.com", "www.kallcon.com"],
    },
  },
};

export default nextConfig;