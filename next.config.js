/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // disable experimental CSS optimization to avoid external 'critters' dependency
  experimental: {
    optimizeCss: false,
  },
}

module.exports = nextConfig
