import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Alte Adressen der Baukasten-Seite (pflegedienst-daheim.de) auf die neuen Seiten
  async redirects() {
    return [
      { source: "/ihlow-aurich-konzept", destination: "/ueber-uns", permanent: true },
      { source: "/ihlow-aurich-pflegeangebot", destination: "/leistungen", permanent: true },
      { source: "/ihlow-aurich-team", destination: "/ueber-uns#team", permanent: true },
      { source: "/ihlow-aurich-kontakt", destination: "/kontakt", permanent: true },
      { source: "/ihlow-aurich-impressum", destination: "/impressum", permanent: true },
      { source: "/ihlow-aurich-datenschutz", destination: "/datenschutz", permanent: true },
    ];
  },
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
