import type { NextConfig } from "next";

/** Sent with every page: no framing by other sites, no guessing of file types. */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Lessons, challenges and Qopqon messages are read from disk at run time.
  outputFileTracingIncludes: {
    "/*": [
      "./content/paths.yaml",
      "./content/lessons/**/*",
      "./content/glossary/**/*",
      "./content/qopqon/**/*",
      "./content/tergov/**/*",
      "./content/en/**/*",
      "./content/buyruqlar/**/*",
      "./content/challenges/**/challenge.yaml",
      "./content/challenges/**/files/**/*",
    ],
  },
  // Solutions, generators and drafts are never needed on the server.
  outputFileTracingExcludes: {
    "/*": [
      "./content/**/solve.*",
      "./content/**/generate.py",
      "./content/**/.flags*",
      "./content/challenges-draft/**/*",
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
