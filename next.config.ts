import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages. See AGENTS.md — do not remove these.
  output: "export",
  basePath: "/portfolio",
  images: {
    unoptimized: true,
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
