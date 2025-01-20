const { setupDevPlatform } = require("@cloudflare/next-on-pages/next-dev");


// if (process.env.NODE_ENV === 'development') {
//   await setupDevPlatform();
// }

/** @type {import('next').NextConfig} */
const urlServeName = 'https://app.restartus.org'
const nextConfig = {
  async rewrites() {
    return [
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
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
}

module.exports = nextConfig
