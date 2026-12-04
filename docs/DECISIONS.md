# Architecture Decision Record

## ADR-001 — Next.js App Router on Vercel

Accepted. It supports server-first content, isolated interactions, metadata and the requested deployment path with low operational burden.

## ADR-002 — Repository-local versioned content package

Accepted for Phases 0–2. Exportable JSON + Schema prevents immediate web/iOS drift without premature repository or CMS infrastructure. Reassess when the native consumer release cadence is known.

## ADR-003 — No placeholder routes

Accepted. Phase 0 publishes `/` plus machine routes and the required subscription endpoint. Navigation targets meaningful homepage sections until full pages pass content review.

## ADR-004 — Original geometric tile art

Accepted. Portable SVG masters avoid commercial design copying and support accessible web/native rendering. A broader commissioned set can replace them without changing tile IDs.

## ADR-005 — External services behind server boundaries

Accepted. Kit uses a validated route; Firebase is deferred. Public configuration and private credentials remain distinct.

## ADR-006 — Annual-card provider disabled by default

Accepted. The manifest explicitly disables official annual-card content until written licensing and review exist.

## ADR-007 — Phase 1 public route inventory

Accepted. Published learning routes, training tools, guide index, about page and readable sitemap are defined in `src/content/routes.ts`. The XML sitemap, HTML sitemap, breadcrumbs and navigation consume the same canonical paths, with content-derived dates rather than build-time timestamps.

## ADR-008 — Shared beginner content release

Accepted. Phase 1 lessons and quiz questions live in versioned JSON under `content/`. Lessons are server-rendered; exercise and quiz state remains isolated in client components and does not enter editorial bundles.
