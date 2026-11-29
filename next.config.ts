import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lessons, challenges and Qopqon messages are read from disk at run time.
  outputFileTracingIncludes: {
    "/*": [
      "./content/lessons/**/*",
      "./content/glossary/**/*",
      "./content/qopqon/**/*",
      "./content/challenges/**/challenge.yaml",
      "./content/challenges/**/files/**/*",
    ],
  },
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
