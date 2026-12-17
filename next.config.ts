import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/vault', destination: '/private-dna-analysis', permanent: true },
      { source: '/batcher', destination: '/faq#sample-collection', permanent: true },
      { source: '/security', destination: '/privacy', permanent: true },
      { source: '/try', destination: '/analyze-dna', permanent: true },
      { source: '/for-developers', destination: '/about#source', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
        pathname: '/**',
      }
    ]
  },
  eslint: {
    // Ignore ESLint errors during production build
    ignoreDuringBuilds: true
  }
};

export default nextConfig;
