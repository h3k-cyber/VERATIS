/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React Strict Mode
  reactStrictMode: true,

  // Use Vercel's recommended output for App Router
  output: 'standalone',

  // Image configuration for optimized images (remotePatterns is the new way)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'veratis.security',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'sxjyjhroavmjrwntdviw.supabase.co',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;