/** @type {import('next').NextConfig} */
const urlServeName = process.env.NODE_ENV === 'production' ? 'https://app.restartus.org' : '';

const nextConfig = {
  assetPrefix: process.env.RESTARTUS_PREVIEW_BUILD === '1' ? '' : urlServeName,
  async headers() {
    return [
      // CORS para APIs, assets (_next), imagens e vídeos
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://restartus.org' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
      {
        source: '/_next/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://restartus.org' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://restartus.org' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
      {
        source: '/videos/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://restartus.org' },
          { key: 'Vary', value: 'Origin' },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/job-suggestions/:path*',
        destination: `${urlServeName}/api/job-suggestions/:path*`,
      },
      {
        source: '/api/email/:path*',
        destination: `${urlServeName}/api/email/:path*`,
      },
      {
        source: '/api/token_price/:path*',
        destination: 'https://api.restartus.org/v1/token_price',
      },
      {
        source: '/api/points/:path*',
        destination: 'https://restartus.org/wp-json/custom/v1/gamipress-points',
      },
      {
        source: '/api/signup/:path*',
        destination: 'https://restartus.org/signup.php',
      },
      {
        source: '/api/log/:path*',
        destination: 'https://restartus.org/log.php',
      },
      {
        source: '/api/log-service/:path*',
        destination: 'https://restartus-frontend-alpha.vercel.app/api/logger',
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "app.restartus.org",
      },
    ],
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.js',
    path: `${urlServeName}/_next/image`,
  },
};

module.exports = nextConfig;