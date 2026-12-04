# Content Schema

Portable JSON Schema files live in `content/schemas`. Content releases use semantic `contentVersion`, stable kebab-case identifiers and a release manifest.

## Core concepts

- Tile identity: ruleset membership, family, optional rank, accessible label and vector asset.
- Exercise: type, ruleset, version, skill, difficulty, question, choices, deterministic evaluation, acceptable answers, explanation and duration.
- Lesson: structured sections, skills and editorial status.
- Future: ruleset metadata, hand patterns, achievements, game-state fixtures and challenge identifiers follow the same ID/version approach.

Changing prose without changing evaluation may increment the patch version. Adding optional fields or content increments minor. Breaking consumer contracts requires a new schema major and side-by-side migration period.

Phase 1 lesson releases also record `reviewedAt`, `path`, direct answer, takeaways, glossary definitions, visible FAQs, previous/next lesson links and a methodology/source note. Quiz questions record stable IDs, topic, choices, explanation and recommended lesson path.

Content must pass schema validation in CI before release. Strategy exercises can declare multiple acceptable answers and should explain uncertainty. Official annual-card providers remain disabled until written authorization and a legal review exist.
