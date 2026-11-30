import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/xiaoha-portfolio-site",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
