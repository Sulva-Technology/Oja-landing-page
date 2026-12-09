# Oja Landing Page

The public marketing site for Oja. A static Next.js 15 page (no API calls, no tracking, no third-party scripts) whose
calls-to-action send people to the buyer marketplace and the provider portal.

```bash
cp .env.example .env.local
npm ci
npm run dev          # http://localhost:3000 (run with -p 3003 if the marketplace uses 3000)
npm run typecheck && npm run lint && npm run build
```

## Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_MARKETPLACE_URL` | production | "I need help" / "Find help" buttons |
| `NEXT_PUBLIC_WORKER_PORTAL_URL` | production | "I offer a service" buttons |
| `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_TERMS_URL`, `NEXT_PUBLIC_PRIVACY_URL` | no | Footer links; each is rendered only if set, so there are no dead links |

A production build **fails** if the two required URLs are missing, so a deployed page can never point at a stale host.

## Content policy

Everything on the page describes behaviour the platform actually has (escrow via Paystack, manual ID review, human
dispute review, automatic bank payouts, a 10% worker fee by default). There are deliberately no invented user counts,
star ratings, testimonials or sample worker profiles. Add real ones only when real data exists.

Before launch the operator still needs to publish **Terms of Service** and a **Privacy Policy** and set the two URLs above.

## Deploy

`output: 'standalone'` is enabled, so `npm run build` produces a self-contained server in `.next/standalone`; it also
deploys unchanged to Vercel. Security headers (CSP, HSTS in production, frame denial) are set in `next.config.ts`.
