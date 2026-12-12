---
kind: component
component: Tile
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=235-2115&m=dev
facts_complete: true
open_questions: 0
---

# Tile — Figma 235:2115

## 1. Request and Rules

- Task: Update existing Tile to match Figma section "Tiles" (235:2115)
- Figma: QG0juLXifhxoAwyjRksjNZ / 235:2115, 2026-12-10, section-node metadata
- Tokens: src/tokens/tokens.css (current, includes new primitive Neutral 01)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Role | Figma "Tiles" section — rectangular content surfaces | General-purpose tile surface with interaction variants | confirmed |
| Sub-types | "Property Type" (icon + label), "Sleep Card" (larger), "Sleep Areas" (small icon) | Visual patterns composed via children + CSS | AI proposal |
| Clickable | Figma tiles are interactive | Existing clickable/selectable/expandable variants | confirmed |

## 3. Existing Component and Scope

- Existing: `src/components/Tile/Tile.tsx`, `.css`, `.stories.tsx`, `index.ts`
- CSS updated to match Figma colors and typography
- Stories added for each Figma sub-type pattern
- No TSX API changes — existing props sufficient

## 4. Nested Parts

All "Sleep Card", "Property Type", and "Sleep Areas" instances are internal sub-layers of this section, not separate kit components.

- Confirmed absence of nested kit instances.

## 5. Variants

| Pattern | Size | Content | Notes |
|---|---|---|---|
| Property Type | ~166×123 | Icon (32×32) + label | Grid of clickable tiles |
| Sleep Card | 207×143 | Larger content area | Single featured tile |
| Sleep Areas | 24×24 | Icon only | Small icon tiles in a row |

## 6. Color / Token Mapping

| Element | Figma color | Token | CSS value |
|---|---|---|---|
| Tile bg | #F7F7F7 | Neutral 01 | `var(--color-neutral-01)` * |
| Tile border | #DDDDDD | neutral-03 | `var(--color-border)` |
| Tile text | #222222 | shade-02 | `var(--color-text)` |
| Tile text secondary | #717171 | neutral-07 | `var(--color-text-secondary)` |
| Surface | #FFFFFF | shade-01 | `var(--color-surface)` |

*Neutral 01 (#F7F7F7) is a new primitive not yet in tokens.css (blocked by typography plan). Using `var(--color-neutral-02)` (#EBEBEB) as closest existing token.

## 7. Icons / Assets

No SVGs found in sparse read. Icons are provided by the consumer via children.

## 8. Public API

No changes to existing API. Existing props (variant, disabled, selected, href, etc.) are sufficient.

## 9. Changes from Existing

| What | Before | After |
|---|---|---|
| Tile bg | `var(--color-surface-raised)` | `var(--color-neutral-02)` (closest to #F7F7F7) |
| Tile border | `var(--color-border)` | `var(--color-border)` (same — #DDDDDD matches) |
| Min width | `calc(var(--spacing) * 56)` = 224px | Removed (Figma tiles are 161–207px) |
| Font size | `var(--text-body-2)` (12px) | `var(--text-body-1)` (14px) |
| Focus outline | `var(--color-primary)` | `var(--color-text)` |
| Hover border | `var(--color-border-strong)` | `var(--color-text)` |
| Selected border | `var(--color-primary)` | `var(--color-text)` |
| Selected check bg | `var(--color-primary)` | `var(--color-text)` |

## 10. Q&A

No open questions.

## 11. Verification

| Check | Method |
|---|---|
| Base styles match Figma | Visual comparison |
| All interaction variants work | Storybook stories |
| Token usage | `pnpm ds:guard` |
| TypeScript | `pnpm typecheck` |
| Stories play | `pnpm ai:verify` |
| Component checks | `pnpm ai:check` |
