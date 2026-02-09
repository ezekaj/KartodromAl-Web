/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/KartodromAl-Web',
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['images.unsplash.com', 'graph.instagram.com', 'scontent.cdninstagram.com'],
  },
}

module.exports = nextConfig