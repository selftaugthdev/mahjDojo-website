# Shared Content Strategy

## Decision

Use a **versioned content package inside this repository during Phases 0–2**. It is the simplest approach that creates one canonical artifact without introducing a repository, package registry or CMS before the authoring workflow is proven.

The `content/` directory can be exported as a versioned archive for iOS. Swift consumers should generate or hand-maintain Codable models against the JSON Schemas, cache a known-good release, and reject unsupported schema majors. IDs—not display strings—are persisted in user progress.

## Options evaluated

| Option | Phase 0 decision |
|---|---|
| Dedicated repository | Too much release overhead before multiple active consumers |
| Versioned package/artifact | Selected; local now, publishable later |
| Backend content delivery | Defer until remote updates and review controls justify operations |

When iOS integration begins, CI should export the package, validate checksums and run identical language-independent fixtures in Swift and TypeScript. Behavioral equivalence must not be claimed until those fixture suites pass for both engines.
