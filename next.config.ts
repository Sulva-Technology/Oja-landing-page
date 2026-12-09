import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

// A deployed landing page whose buttons point nowhere (or at someone else's site) is a silent failure; fail the build instead.
// CI sets placeholders; real deployments must set the real URLs.
if (isProd) {
  for (const name of ['NEXT_PUBLIC_MARKETPLACE_URL', 'NEXT_PUBLIC_WORKER_PORTAL_URL']) {
    if (!process.env[name]) throw new Error(`${name} must be set for a production build (see .env.example)`);
  }
}

// Static marketing site: no API calls, no third-party scripts. Next.js needs its inline bootstrap script.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(isProd ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'standalone',
  transpilePackages: ['motion'],
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
