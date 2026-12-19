/** @type {import('next').NextConfig} */
const privateHeaders = [
  { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'same-origin' },
];
const nextConfig = {
  async headers() {
    return ['/admin/:path*','/dashboard/:path*','/workflow/:path*','/login/:path*'].map(source=>({source,headers:privateHeaders}));
  },
  async rewrites() { return [{ source: '/api/:path*', destination: `${process.env.API_INTERNAL_URL || (process.env.NODE_ENV === 'production' ? 'http://api:4000' : 'http://localhost:4000')}/api/:path*` }]; }
};
export default nextConfig;
