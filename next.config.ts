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

  // Explicitly configure module resolution to prevent Vercel misdetecting the framework
  experimental: {
    // This helps Turbopack correctly resolve @/ paths in production
    turboCss: true,
  },
};

export default nextConfig;