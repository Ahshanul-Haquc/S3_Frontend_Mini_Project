/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL ?? 'http://localhost:3000';

const nextConfig = {
  reactStrictMode: true,
  // Browser calls /api/... on this Next.js server, and Next forwards it to the backend.
  // This avoids CORS problems because the browser only ever talks to one origin.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*` }];
  },
};

module.exports = nextConfig;
