
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Disable strict mode to prevent double-rendering
  images: {
    domains: [
      'images.unsplash.com',
      'unsplash.com',
      'pexels.com',
      'pixabay.com',
      'giphy.com',
      'wikimedia.org',
    ],
    unoptimized: true,
  },
  // Disable server-side rendering for components that use browser APIs
  compiler: {
    styledComponents: true,
  },
  // Suppress hydration warnings in development
  onDemandEntries: {
    // period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 2,
  },
  // Force specific pages to be completely client-side rendered
  webpack: (config, { isServer }) => {
    // Add a cache-busting query parameter to dynamic imports
    config.output.chunkFilename = isServer
      ? `[name].js`
      : `static/chunks/[name].[contenthash].js`;
    
    return config;
  },
  // Allow cross-origin requests during development
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
