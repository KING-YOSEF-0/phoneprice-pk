import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/phoneprice-pk",
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
};
export default nextConfig;