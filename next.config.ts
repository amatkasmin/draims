import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/redactie-agents",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
