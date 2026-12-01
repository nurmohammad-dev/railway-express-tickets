import type { NextConfig } from "next"

const apiOrigin = process.env.API_ORIGIN ?? "http://localhost:5000"

const nextConfig: NextConfig = {
  // Same-origin proxy so Better Auth cookies work without CORS.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiOrigin}/api/:path*`,
      },
    ]
  },
}

export default nextConfig
