import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  basePath: '/ntoric',
  assetPrefix: '/ntoric/',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
