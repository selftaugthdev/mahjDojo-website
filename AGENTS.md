# MahjDojo Agent Guide

MahjDojo is a premium American Mahjong learning platform. Its product promise is **Learn. Play. Master.** The site must deliver genuine education—not function as a thin app advertisement.

## Before making changes

Read `docs/PRODUCT_VISION.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/LEGAL_AND_LICENSING.md`, and the domain-specific document for the area being changed. Check `docs/DECISIONS.md` and update `docs/IMPLEMENTATION_STATUS.md` when work changes scope or status.

## Non-negotiables

- Do not reproduce, scrape, infer, scan, or reconstruct National Mah Jongg League annual-card hands or layouts. Do not imply affiliation or endorsement.
- Mahjong rules and strategy content must follow Draft → Rule verification → Review → Publish → Update. Do not publish unreviewed AI-authored rules.
- Do not invent testimonials, usage statistics, ratings, prices, availability, partnerships, founder experiences, or app release dates.
- Foundational practice must work without registration. Store early progress locally; introduce identity only when it provides value.
- Keep educational content platform-neutral, versioned and stable-ID based. Update JSON schemas and fixtures alongside behavioral changes.
- Prefer Server Components. Add `"use client"` only for real interaction. Keep gameplay code out of editorial bundles.
- Meet WCAG 2.2 AA intent: keyboard access, visible focus, meaningful tile labels, large targets and feedback that does not depend on color.
- Never expose private keys. Validate all external input. Do not send personal information to analytics.

## Engineering workflow

Use strict TypeScript, semantic HTML and semantic design tokens. Run `npm run typecheck`, `npm test`, `npm run build`, and relevant Playwright tests. Never claim a check passed unless it was executed. Do not add a route until it has meaningful content and a real user purpose. Record architecture decisions in `docs/DECISIONS.md`.

## Key sources of truth

- Product and scope: `docs/PRODUCT_REQUIREMENTS.md`, `docs/ROADMAP.md`
- System boundaries: `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`
- Content: `docs/CONTENT_SCHEMA.md`, `docs/SHARED_CONTENT.md`, `docs/RULES_REFERENCE.md`
- Brand/UI: `docs/DESIGN_SYSTEM.md`
- Compliance: `docs/LEGAL_AND_LICENSING.md`
- Measurement and acquisition: `docs/ANALYTICS.md`, `docs/SEO_STRATEGY.md`, `docs/EMAIL_MARKETING.md`
- Current state: `docs/IMPLEMENTATION_STATUS.md`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
