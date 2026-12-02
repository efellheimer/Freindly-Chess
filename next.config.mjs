/** @type {import('next').NextConfig} */

// The GitHub repo is named Freindly-Chess. Project Pages serves the site
// under that path. Rename to friendly-chess was refused (HTTP 403).
const basePath = '/Freindly-Chess'

const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
}

export default nextConfig
