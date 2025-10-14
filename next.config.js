/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/analytics/:path*',
        destination: 'http://localhost:3001/analytics/:path*',
      },
    ];
  },
};

module.exports = nextConfig;