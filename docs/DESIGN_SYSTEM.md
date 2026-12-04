# Design System

## Direction

Premium editorial warmth with disciplined interface clarity: calm, social and intelligent, never casino-coded or generic SaaS. Serif display type creates cultural richness; sans-serif UI type keeps tools readable.

## Tokens

| Role | Token | Value |
|---|---|---|
| Primary | `--forest` | `#315744` |
| Primary dark | `--forest-dark` | `#233F32` |
| Supporting | `--sage` | `#A8BBA1` |
| Canvas | `--ivory` | `#FFF9EF` |
| Accent | `--rose` | `#BD8793` |
| Accent 2 | `--gold` | `#C5A16A` |
| Ink | `--charcoal` | `#26352D` |

Editorial headings use Cormorant Garamond; interface text uses Manrope. Body type is never below 16px; small metadata is non-essential. Buttons are pill-shaped but cards use restrained radii to avoid generic SaaS styling.

## Interaction and accessibility

Targets should be at least 44px. Focus uses a visible rose outline. Correct/incorrect states use text, symbols and borders in addition to color. Tiles require accessible identity labels; visual-only decorative tiles are hidden. Reduced-motion preferences disable transitions. New components must be tested at mobile and desktop widths.

## Artwork

The Phase 0 tile system is original geometric SVG artwork. It deliberately avoids copying any commercial set. Master vectors live in `public/tiles`; runtime rendering may use equivalent component geometry.
