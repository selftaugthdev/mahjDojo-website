# Architecture

## Feasibility assessment

The requested platform is feasible with the selected stack. Next.js supports server-rendered editorial content and isolated client-side training tools; Vercel supplies the shortest deployment path. Firebase can later provide cross-platform identity and Firestore synchronization. The main risks are content verification, annual-card licensing, identity linking across web/iOS, and keeping two game engines behaviorally aligned.

## Phase 0 shape

```text
Next.js App Router
├── Server-rendered homepage and SEO metadata
├── Client islands: navigation, signup, tile exercise
├── Versioned JSON content + JSON Schema
├── Original SVG tile assets
└── Server route: validated Kit subscription boundary

## Phase 1 shape

```text
Public route inventory
├── Server-rendered learning hub, five lessons, guides, about and HTML sitemap
├── Client islands: navigation, tile challenge, knowledge quiz
├── Versioned lessons + quiz fixtures with stable IDs
└── XML sitemap derived from the same inventory and content review dates
```
```

Content-heavy pages should remain Server Components. Interactive trainers load their own client boundary. Editorial pages must not import engine or training bundles. External integrations are wrapped server-side; secrets never use `NEXT_PUBLIC_`.

Phase 1 quiz progress is session-only and does not require identity. FAQ structured data is emitted only where the exact question and answer are visible in the lesson HTML.

## Future boundaries

- `content/`: portable authored data and language-independent fixtures.
- Web evaluator: deterministic TypeScript rules operating on content data.
- Firebase: auth, progress documents and App Check, added in Phase 4.
- Cloud Functions: privileged cross-platform work only, not routine page rendering.
- Kit: server-only subscriber operations.
- Native app: consumes released content artifacts and validates its Swift engine against the same fixtures.

## Dependencies and risks

Runtime dependencies are intentionally small: Next, React and Zod. Tailwind, Vitest and Playwright are development dependencies. Google-hosted fonts are optimized by `next/font` at build time; a network-restricted build may require checked-in font files. See `LEGAL_AND_LICENSING.md` and `DEPLOYMENT.md` for non-code blockers.

Production builds currently opt into Next's webpack path because Turbopack's CSS worker attempts to bind a local port in the managed build sandbox. This is an environment compatibility choice, not an application architecture dependency; re-evaluate after CI is established.
