import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Keep links to the previous site's pages working.
  async redirects() {
    return [
      { source: "/shop", destination: "/products", permanent: true },
      { source: "/shop/:path*", destination: "/products/:path*", permanent: true },
      { source: "/catalogues", destination: "/catalogue", permanent: true },
      { source: "/catalogues/:path*", destination: "/catalogue", permanent: true },
      { source: "/cart", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
