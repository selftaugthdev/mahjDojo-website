# MahjDojo Web

The official web platform for MahjDojo: a premium American Mahjong learning and training ecosystem. Phase 0 provides a deployable pre-launch homepage, an accessible tile-recognition preview, portable content specifications, SEO foundations and planning documents.

## Local development

Requires Node.js 22+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The exercise works without external configuration. Waitlist submissions require Kit variables; without them the endpoint returns a clear service-unavailable message and stores nothing.

## Quality checks

```bash
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Architecture

Next.js App Router, React, strict TypeScript, Tailwind CSS, Zod, Vitest and Playwright. Vercel is the initial deployment target. Firebase and Kit boundaries are documented but intentionally not fully implemented in Phase 0. Start with `AGENTS.md` and `docs/ARCHITECTURE.md`.

MahjDojo is independent and is not affiliated with or endorsed by the National Mah Jongg League.
