# Implementation Status

Updated: 2026-12-04

## Phase 0 delivered

- Next.js 16 App Router, React 19, strict TypeScript, Tailwind 4.
- Premium responsive homepage with all requested narrative sections adapted to honest pre-launch status.
- Responsive desktop/mobile navigation with only meaningful destinations.
- Three-question accessible tile-recognition preview and original SVG artwork.
- Versioned JSON Schemas, content manifest and sample cross-platform content.
- Dynamic metadata, canonical, sitemap, robots, Open Graph image, Organization JSON-LD and baseline security headers.
- Server-only Kit subscription boundary with Zod validation and explicit consent.
- Vitest and Playwright test foundations, `.env.example`, Vercel config and project documentation.

## Phase 1 delivered

- Public `/learn`, five beginner lessons, `/train`, tile challenge, knowledge quiz, `/guides`, `/about` and readable `/sitemap` routes.
- Versioned lesson and quiz data with direct answers, takeaways, glossary, visible FAQs, source notes and stable previous/next/practice links.
- Session-only quiz progress, explanations, topic feedback, deterministic recommendations and retry behavior.
- Shared canonical route inventory drives navigation, breadcrumbs, HTML sitemap and XML sitemap with content-derived `lastmod` values.
- Mobile navigation now has explicit open/close labels, `aria-expanded`, focus return, Escape close, focus containment and inert background content.

## Intentionally not implemented

No full Academy routes, daily challenge, Firebase, account pages, full game, official annual-card material, shopping catalog, affiliate data or unreviewed legal pages.

## Validation record

- `npm run typecheck`: passed on 2026-12-03.
- `npm test`: passed, 4 files and 6 tests, including exercise evaluation, immediate feedback, subscription validation and JSON Schema validation.
- `npm run build`: passed with Next.js 16.5.0 using the documented webpack path; homepage, social image, robots and sitemap prerendered, subscription route dynamic.
- `npm run test:e2e`: passed on 2026-12-04, 5 journeys across desktop Chromium and mobile WebKit, plus one intentional desktop-only mobile-navigation skip. Coverage includes 320/375/390px overflow checks, full quiz completion and mobile navigation focus behavior.
- Dependency installation audit: 0 known vulnerabilities reported by npm.
- Browser screenshots through the integrated visual-inspection host were unavailable; functional browser verification completed through Playwright instead.

## Open decisions

Founder approval of brand/copy; named rules reviewer; Kit form IDs and opt-in mode; legal entity/policy review; whether local fonts should replace Google font build fetching; native content artifact release ownership.

## Known implementation constraints

- Waitlist/newsletter submissions deliberately return a transparent “being connected” response until valid Kit configuration is supplied.
- There is no persistent progress in Phase 0; the exercise session is memory-only.
- The build uses webpack because the managed sandbox blocks Turbopack's CSS worker port binding. Re-test Turbopack in Vercel/CI.
