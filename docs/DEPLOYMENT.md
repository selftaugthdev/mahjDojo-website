# Deployment

Initial target: Vercel, using `vercel.json` and the Next.js preset. Connect the repository, set production/preview environments separately, and run `npm run build`.

## Required configuration

Set `NEXT_PUBLIC_SITE_URL`. Configure Kit variables only after forms exist. Google verification is optional until Search Console setup. Firebase variables remain unused in Phase 0. Never paste secrets into source or expose server values with `NEXT_PUBLIC_`.

## Launch checklist

1. Founder approves copy, brand and independent-status disclaimer.
2. Legal professional reviews published policies before their routes exist.
3. Rule reviewer approves any academy content.
4. Configure Kit and submit a real double-opt-in test.
5. Confirm canonical production domain, robots and sitemap.
6. Run typecheck, unit, build, E2E, keyboard and responsive checks.
7. Add CSP after inventorying Vercel/analytics/Kit origins; the current security headers are a baseline, not a complete CSP.
8. Configure monitoring, rate limiting and rollback ownership.

Preview deployments must be non-indexable through Vercel controls or response headers.
