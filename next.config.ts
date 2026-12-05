import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? (process.env.PAGES_BASE_PATH ?? "/digital-passport-test") : "";

const nextConfig: NextConfig = {
  pageExtensions: ["tsx", "ts", "jsx", "js", pages ? "pages.ts" : "local.ts"],
  ...(pages && { output: "export", trailingSlash: true, basePath }),
  env: {
    NEXT_PUBLIC_GITHUB_PAGES: String(pages),
    NEXT_PUBLIC_BASE_PATH: basePath,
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
