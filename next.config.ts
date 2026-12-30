import { resolve } from "node:path";
import type { NextConfig } from "next";

const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_MEDIALANE_BACKEND_URL ?? "https://api.medialane.io";

const enforcedCsp = [
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
].join("; ");

const reportOnlyCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${BACKEND_ORIGIN} https://www.google-analytics.com https://region1.google-analytics.com`,
  "worker-src 'self' blob:",
  "frame-src 'self' https://www.youtube-nocookie.com",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: enforcedCsp },
  { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@medialane/ui"],
  },
  async redirects() {
    return [
      { source: "/terms",          destination: "https://docs.medialane.io/guidelines/terms",          permanent: true },
      { source: "/privacy",        destination: "https://docs.medialane.io/guidelines/privacy",        permanent: true },
      { source: "/platform", destination: "/", permanent: true },
      { source: "/business", destination: "/", permanent: true },
      { source: "/infrastructure", destination: "/launchpad", permanent: true },
      { source: "/questions", destination: "/", permanent: true },
      { source: "/partners", destination: "/developers", permanent: true },
      { source: "/services/ip", destination: "/ip-protection", permanent: true },
      { source: "/services/ai-data", destination: "/ai-data", permanent: true },
      { source: "/services/data-tokenization", destination: "/services#data-tokenization-erc721", permanent: true },
      { source: "/services/tickets", destination: "/services#ip-ticketing", permanent: true },
      { source: "/services/certificates", destination: "/services#certificate-emission", permanent: true },
      { source: "/services/tokenize", destination: "/services", permanent: true },
      { source: "/services/nfteditions", destination: "/services#mip-erc1155", permanent: true },
      { source: "/services/club", destination: "/services#ip-club", permanent: true },
      { source: "/services/sponsorship", destination: "/services#ip-sponsorship", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gateway.pinata.cloud",
        pathname: "/ipfs/**",
      },
      {
        protocol: "https",
        hostname: "**.mypinata.cloud",
      },
      {
        protocol: "https",
        hostname: "ipfs.io",
        pathname: "/ipfs/**",
      },
      {
        protocol: "https",
        hostname: "dweb.link",
        pathname: "/ipfs/**",
      },
      {
        protocol: "https",
        hostname: "cloudflare-ipfs.com",
        pathname: "/ipfs/**",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  webpack: (config, { isServer }) => {
    // Next caches which file each @medialane/ui export lives in and never rechecks it,
    // so the build cache has to be tied to the installed version.
    config.cache.buildDependencies.medialaneUi = [resolve("node_modules/@medialane/ui/package.json")];
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        ws: false,
      };
    }
    return config;
  },
};

export default nextConfig;
