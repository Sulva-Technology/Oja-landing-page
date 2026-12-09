/**
 * Where the CTAs go. These are build-time env vars; next.config.ts refuses to build a production bundle without them,
 * so a deployed landing page can never ship pointing at someone else's (or a stale) URL.
 */
const strip = (v: string | undefined, fallback: string) => (v ?? fallback).replace(/\/+$/, '');

export const MARKETPLACE_URL = strip(process.env.NEXT_PUBLIC_MARKETPLACE_URL, 'http://localhost:3000');
export const WORKER_PORTAL_URL = strip(process.env.NEXT_PUBLIC_WORKER_PORTAL_URL, 'http://localhost:3002');

// Optional: rendered only when configured, so there are never dead "#" links.
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
// The built-in /terms and /privacy pages are used unless you point these at your own counsel-approved pages.
export const TERMS_URL = process.env.NEXT_PUBLIC_TERMS_URL || '/terms';
export const PRIVACY_URL = process.env.NEXT_PUBLIC_PRIVACY_URL || '/privacy';
