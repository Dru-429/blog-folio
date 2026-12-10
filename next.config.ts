import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return ["dhruvx.studio", "dhruv10x.vercel.app"].map((host) => ({
      source: "/",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.dhruvx.studio/",
      permanent: true,
    }));
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
