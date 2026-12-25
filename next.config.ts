/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React Strict Mode
  reactStrictMode: true,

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