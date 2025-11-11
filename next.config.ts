import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Enable standalone output for Docker
  output: 'standalone',

  experimental: {
    // Enables file system caching across restarts for faster dev server bootup
    turbopackFileSystemCacheForDev: true,
  },
}

export default nextConfig
