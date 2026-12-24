import type { NextConfig } from "next";

// Every page is static, so Cloudflare serves plain files and no server is needed.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
