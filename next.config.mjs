/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode
  reactStrictMode: true,

  // SCSS support
  sassOptions: {
    includePaths: ['./styles'],
  },

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [480, 800, 1400],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'img.shields.io',
      },
    ],
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Redirects for backwards compatibility with Jekyll URLs
  async redirects() {
    return [
      // Blog year archives (Jekyll format)
      {
        source: '/blog/:year(\\d{4})/',
        destination: '/blog/year/:year',
        permanent: true,
      },
      // Blog tag archives
      {
        source: '/blog/tag/:tag/',
        destination: '/blog/tag/:tag',
        permanent: true,
      },
      // Blog category archives
      {
        source: '/blog/category/:category/',
        destination: '/blog/category/:category',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
