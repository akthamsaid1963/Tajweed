import type { NextConfig } from "next";

// The site is served from the custom domain (tajweeds.com), not from
// the repository sub-path. A /Tajweed basePath breaks CSS and JS asset URLs.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "",
  images: { unoptimized: true }
};

export default nextConfig;
