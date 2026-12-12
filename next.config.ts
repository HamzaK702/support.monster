import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // This build ships one page; send the root to it.
  async redirects() {
    return [{ source: "/", destination: "/whatsapp-business-api/pakistan", permanent: false }];
  },
};

export default nextConfig;
