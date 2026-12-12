---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=235-2642&m=dev
facts_complete: true
open_questions: 0
---

# Callout Component — Airbnb UI Kit

## 1. Request and Rules

- Task: Implement Figma node 235:2642 "Callouts" section — 2 Callout content variants + 3 Callout Icon variants
- Read: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma: QG0juLXifhxoAwyjRksjNZ / 235:2642, 2026-12-10, MCP get_design_context (5 instances)
- Tokens: tokens.css latest (21 semantic roles including accent, accent-subtle, text-error)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Component role | Figma "Callouts" section, 2 content + 3 icon variants | Highlight/emphasize information — property highlights, cancellation notices | confirmed |
| Clickable | No click states in Figma | Non-interactive display component | confirmed |
| Keyboard/focus | No focus states in Figma | No keyboard handling needed | confirmed |
| Disabled | No disabled states in Figma | No disabled prop | confirmed |

## 3. Existing Components and Scope

- New component: `src/components/Callout/Callout.tsx`, `.css`, `.stories.tsx`, `index.ts`
- No existing Callout component to modify
- Uses existing tokens only (no new tokens needed beyond what was just approved)

## 4. Nested Parts

| Figma instance | Original component/set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Callout Icons (238:3067) | unknown (SVG asset) | Diamond | Callouts | none — drawn inline SVG | confirmed |
| Callout Icons (238:3068) | unknown (SVG asset) | Tags | Callouts | none — drawn inline SVG | confirmed |
| Callout Icons (238:3069) | unknown (SVG asset) | Clock | Callouts | none — drawn inline SVG | confirmed |

- Icons are drawn as inline SVGs from Figma geometry (Accent 01 fill + Accent 02 stroke)

## 5. Variants

| Node ID | Variant | Size | Structure |
|---|---|---|---|
| 238:3071 | Callout "Cancelation" | 361×165 | White card, border, "Your reservation" heading, thumbnail placeholder, "CANCELED" label (red), property name, reservation code |
| 238:3070 | Callout "PropertyHighlight" | 349×86 | White card, border, bold + regular text, diamond icon on right |
| 238:3067 | CalloutIcon "Diamond" | 32×32 | Diamond/gem SVG (Accent 01 fill, Accent 02 stroke) |
| 238:3068 | CalloutIcon "Tags" | 32×32 | Price tags SVG (Accent 01 fill, Accent 02 stroke) |
| 238:3069 | CalloutIcon "Clock" | 32×32 | Clock SVG (Accent 01 fill, Accent 02 stroke) |

## 6. Color/Token Mapping

| Element | Figma Value | Primitive | Semantic Role |
|---|---|---|---|
| Icon fill background | #F6D7DF | accent-01 | accent-subtle |
| Icon stroke | #D03660 | accent-02 | accent |
| CANCELED label text | #C13515 | error-02 | text-error |
| Card background | #FFFFFF | shade-01 | surface |
| Card border | #DDDDDD | neutral-03 | border |
| Heading text | #222222 | shade-02 | text |
| Body text | #222222 | shade-02 | text |
| Thumbnail placeholder | #DDDDDD | neutral-03 | surface-raised |

## 7. Icons

| Icon | SVG Source | Size | Colors |
|---|---|---|---|
| Diamond | Figma SVG (569836a9...) | 32×32 | Accent 01 fill, Accent 02 stroke |
| Tags | Figma SVG (f229b359...) | 32×32 | Accent 01 fill, Accent 02 stroke |
| Clock | Figma SVG (6f0ace34...) | 32×32 | Accent 01 fill, Accent 02 stroke |

## 8. Public API

### Callout (content variants)

| prop | Type | Default | Description |
|---|---|---|---|
| variant | "propertyHighlight" \| "cancelation" | "propertyHighlight" | Content variant |
| title | string | — | Heading text (cancelation only) |
| children | ReactNode | — | Body text content |
| iconName | "diamond" \| "tags" \| "clock" | "diamond" | Icon to show (propertyHighlight only) |
| statusLabel | string | — | Status label text (cancelation only, e.g. "CANCELED") |
| statusColor | string | var(--color-text-error) | Status label color |
| thumbnail | ReactNode | — | Thumbnail content (cancelation only) |
| meta | string | — | Meta text (cancelation only, e.g. reservation code) |

### CalloutIcon (standalone icon)

| prop | Type | Default | Description |
|---|---|---|---|
| name | "diamond" \| "tags" \| "clock" | "diamond" | Icon variant |

## 9. Q&A

No open questions.

## 10. Verification Plan

| Check | Method |
|---|---|
| 2 Callout variants render correctly | Storybook stories + ai:check |
| 3 CalloutIcon variants render correctly | Storybook stories + DOM inspection |
| Token usage (no hardcoded colors) | ds:guard G1 |
| TypeScript compiles | typecheck |
| Stories play functions pass | ai:verify |

## 11. User Review

- Structure: Single Callout component with variant prop + exported CalloutIcon sub-component
- Icons: Drawn inline from Figma SVG geometry
- Tokens: accent, accent-subtle, text-error (newly approved)
- Approved revision: pending
