import type { NextConfig } from "next";
import {
  sharedAdminOrigin,
  sharedAdminHeaders,
  sharedAdminRedirects,
  sharedAdminRewrites,
} from "./lib/shared-admin.mjs";

const adminOrigin = sharedAdminOrigin();
const config: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.moroccotourmarrakech.com" },
      { protocol: "https", hostname: "moroccotourmarrakech.com" },
      ...(adminOrigin ? [{
        protocol: "https" as const,
        hostname: new URL(adminOrigin).hostname,
        pathname: "/public/assets/**",
      }] : []),
    ],
  },
  async redirects() {
    return sharedAdminRedirects();
  },
  async rewrites() {
    return sharedAdminRewrites();
  },
  async headers() {
    return [
      ...sharedAdminHeaders(),
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};
export default config;
