# Data Model

## Content

Stable entities: `ruleset`, `tile`, `skillCategory`, `lesson`, `exercise`, `handPattern`, `achievement`, `gameStateFixture`, `challenge`. Each carries a stable ID and content/schema version. Locale and ruleset are explicit; display strings are not identifiers.

## Future user data

`users/{uid}`: profile, locale, consent metadata and lifecycle timestamps. `users/{uid}/progress/{contentId}`: version, status, best result and timestamps. `users/{uid}/attempts/{attemptId}`: exercise ID/version, aggregate outcome and duration—never answer free text or unnecessary personal data. Streaks derive from dated activity in a declared timezone.

Anonymous local progress uses a versioned browser key and migrates through an explicit account-link flow. Firebase security rules default-deny and restrict documents to their owner. Deletion covers Auth, Firestore and external mappings; export scope is defined before account launch.

Product records later include brand, name, variant compatibility, category, licensed images, canonical/affiliate URLs, price/currency, verification timestamp, availability and attributes.
