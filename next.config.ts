import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/trading-notes/trading-models",
        destination: "/life-notes/trading-models",
        permanent: true,
      },
      {
        source: "/notes/:slug*",
        destination: "/life-notes/:slug*",
        permanent: true,
      },
      {
        source: "/trading-concept/notes/:slug*",
        destination: "/trading-notes/:slug*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
