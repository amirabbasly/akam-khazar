/** @type {import('next').NextConfig} */
const nextConfig = { async rewrites() { return [{ source: '/api/:path*', destination: `${process.env.API_INTERNAL_URL || (process.env.NODE_ENV === 'production' ? 'http://api:4000' : 'http://localhost:4000')}/api/:path*` }]; } };
export default nextConfig;
