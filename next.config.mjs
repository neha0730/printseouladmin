// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['mongoose'],
  },
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      topLevelAwait: true,
    };
    return config;
  },
  // Enable trailing slashes for better SEO
  trailingSlash: false,
  // Enable static pages for better performance
  output: 'standalone',
};

export default nextConfig;