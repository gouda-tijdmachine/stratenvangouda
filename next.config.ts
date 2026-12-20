import type { NextConfig } from "next";

// Volledig statische export: de site kan op elke webserver (nginx/Apache) van
// Die Goude geserveerd worden zonder Node.js-proces. Zie README voor deployment.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Twee root-layouts (app/(nl)/ en app/[taal]/) voor de taalversies: één
  // gedeelde 404 via app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
