# Testing Strategy

## Layers

- Unit: exercise evaluation, challenge IDs, tile mappings and local-progress migrations.
- Schema: all JSON content validates; IDs and references are unique and resolvable.
- Component: keyboard choices, non-color feedback, form validation and responsive navigation.
- Playwright: landing → free exercise → feedback → result → optional waitlist; metadata/sitemap; mobile layout.
- Manual: screen reader, reduced motion, real devices, content/rules review and visual regression before release.

Phase 0 includes Vitest evaluation/component tests and desktop/mobile Playwright journeys. CI should run typecheck, unit tests, build and Chromium E2E; broader browsers can run nightly. Tests use deterministic fixtures and must not call live Kit/Firebase.

Performance targets are field goals: LCP <2.5s, INP <200ms and CLS <0.1 at p75. Validate with production RUM after consent and sufficient traffic; lab results are diagnostics, not claims.
