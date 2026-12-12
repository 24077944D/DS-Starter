---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-2569&m=dev
facts_complete: true
open_questions: 0
---

# Chip Component — Airbnb UI Kit

## 1. Request and Rules

- Task: Implement Figma node 234:2569 "Chips" section — Map Chip + Chip (with Focus state)
- Read: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma: QG0juLXifhxoAwyjRksjNZ / 234:2569, 2026-12-10, MCP get_design_context
- Tokens: tokens.css latest (23 semantic roles + new elevation-02 shadow)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Component role | Figma "Chips" section, 2 chip types | Small selectable/filter tags — map price chips and filter chips | confirmed |
| Clickable | No explicit click states in Figma | onClick prop for interactivity | confirmed |
| Keyboard/focus | Focus state shown (double-ring) | focus-visible shows double-ring border | confirmed |
| Selected/favorited | Map Chip has Favorited state with heart | isFavorite prop toggles heart icon | confirmed |

## 3. Existing Components and Scope

- New component: `src/components/Chip/Chip.tsx`, `.css`, `.stories.tsx`, `index.ts`
- Uses existing tokens + new `elevation-02` shadow

## 4. Nested Parts

| Figma instance | Original component/set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| heart icon (181:1584) | unknown (SVG asset) | Favorited | Map Chip | none — drawn inline SVG | confirmed |

## 5. Variants

| Node ID | Variant | Size | Structure |
|---|---|---|---|
| 238:3297 | MapChip Default | 44×29 | White pill, shadow, "$99" text, rounded-full |
| 238:3302 | MapChip Favorited | 68×29 | Same + red heart icon (Primary 01 #F6475F) |
| 238:3303 | Chip Default | 59×40 | White pill, 1px border #DDD, "1" text, rounded-full |
| 238:3307 | Chip Focus | 65×46 | Double-ring: outer 2px #222 border + inner white chip |

## 6. Color/Token Mapping

| Element | Figma Value | Primitive | Semantic Role |
|---|---|---|---|
| Chip bg | #FFFFFF | shade-01 | surface |
| Chip text | #222222 | shade-02 | text |
| Chip border | #DDDDDD | neutral-03 | border |
| Focus ring | #222222 | shade-02 | text |
| Heart icon (favorited) | #F6475F | primary-01 | **chip-accent** (new role needed) |
| Map Chip shadow | 0px 1px 5px -363px #00000030 | elevation-02 | — (layout token) |

## 7. Icons

| Icon | SVG Source | Size | Colors |
|---|---|---|---|
| heart (favorited) | Figma SVG (6b129e23...) | 16×16 | Primary 01 #F6475F |

## 8. Public API

### Chip (filter chip)

| prop | Type | Default | Description |
|---|---|---|---|
| children | ReactNode | — | Label text |
| selected | boolean | false | Selected/focus state (double-ring border) |
| onClick | () => void | — | Click handler |

### MapChip (map price chip)

| prop | Type | Default | Description |
|---|---|---|---|
| children | ReactNode | — | Price text (e.g. "$99") |
| isFavorite | boolean | false | Shows heart icon in Primary 01 color |
| onFavoriteClick | () => void | — | Heart click handler |
| onClick | () => void | — | Chip click handler |

## 9. Q&A

No open questions.

## 10. Verification Plan

| Check | Method |
|---|---|
| Chip renders with border + rounded-full | Storybook + ai:check |
| Chip Focus shows double-ring | Storybook story |
| MapChip renders with shadow | Storybook + ai:check |
| MapChip Favorited shows heart | Storybook story |
| Token usage (no hardcoded colors) | ds:guard G1 |
| TypeScript compiles | typecheck |
| Stories play functions pass | ai:verify |

## 11. User Review

- Two components: Chip (filter) and MapChip (price)
- Heart icon drawn inline from Figma SVG
- New token role needed: chip-accent = Primary 01 (#F6475F)
- Approved revision: pending
