import createNextIntlPlugin from "next-intl/plugin";

import type { NextConfig } from "next";

// Reads each request's language and its messages (i18n/request.ts).
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // /solutions is the one overview for use cases and industries; the old
  // overview pages send visitors to its matching section.
  async redirects() {
    const solutionRedirects = [
      {
        source: "/use-cases",
        destination: "/solutions#use-cases",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/solutions#industries",
        permanent: true,
      },
      // Survey moved from Industries to Use cases.
      {
        source: "/industries/survey",
        destination: "/use-cases/survey",
        permanent: true,
      },
    ];
    return [
      ...solutionRedirects,
      // The same moves for the Hebrew pages, which live under /he.
      ...solutionRedirects.map((redirect) => ({
        ...redirect,
        source: `/he${redirect.source}`,
        destination: `/he${redirect.destination}`,
      })),
      // The legal pages are in English only (the owner's call). Not
      // permanent, in case they are translated one day.
      ...["/privacy-policy", "/terms-of-service", "/dpa"].map((path) => ({
        source: `/he${path}`,
        destination: path,
        permanent: false,
      })),
    ];
  },
  // Heebo's web files (Hebrew pages) carry their content in their names,
  // so browsers may keep them for a year.
  async headers() {
    return [
      {
        source: "/fonts/heebo/:file(.*\\.woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  allowedDevOrigins: ["*.ngrok-free.app"],

  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
