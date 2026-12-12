---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-2096&m=dev
facts_complete: true
open_questions: 0
---

# Navigation Component — Airbnb UI Kit

## 1. Request and Rules

- Task: Implement Figma node 234:2096 "Navigation" section — 3 navigation variants
- Read: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma: QG0juLXifhxoAwyjRksjNZ / 234:2096, 2026-12-10, MCP get_design_context
- Tokens: tokens.css latest (24 semantic roles)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Component role | Figma "Navigation" section, 3 variants | Top navigation bar — main site nav, compact search, expanded search | confirmed |
| Clickable | Search bar items, login button, menu | onClick props for interactive elements | confirmed |
| Keyboard/focus | No explicit focus states in Figma | Standard focus-visible outlines | confirmed |

## 3. Existing Components and Scope

- New component: `src/components/Navigation/Navigation.tsx`, `.css`, `.stories.tsx`, `index.ts`
- Uses existing tokens only
- Logo is an image asset from Figma (will use a text placeholder "airbnb" with the Airbnb-style font since we can't use the actual image asset)

## 4. Nested Parts

| Figma instance | Original component/set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Search icon (I27:9260;27:9207) | unknown (SVG asset) | — | Main Nav, Stays Nav | none — drawn inline SVG | confirmed |
| Globe icon (I8:194;6:807) | unknown (SVG asset) | — | Main Nav | none — drawn inline SVG | confirmed |
| Menu icon (I8:194;6:802) | unknown (SVG asset) | — | Main Nav | none — drawn inline SVG | confirmed |
| User avatar (I8:194;6:789) | unknown (SVG asset) | — | Main Nav | none — drawn inline SVG | confirmed |
| Chevron down (I27:9260;27:9203 etc) | unknown (SVG asset) | — | All variants | none — drawn inline SVG | confirmed |

- All icons drawn as inline SVGs from Figma geometry

## 5. Variants

| Node ID | Variant | Size | Structure |
|---|---|---|---|
| 239:2831 | MainNavigation | 1440×81 | Full-width nav bar: Logo (left) + Search pill (center) + Become a Host + Globe + Menu+Avatar (right) |
| 239:2832 | StaysNavigation | 352×48 | Compact pill: "Anywhere" + "Any week" + "Add guests" + Search icon button |
| 239:2833 | ExpandedStaysNavigation | 743×63 | Expanded pill: Where/Check-in/Check-out/Who fields + Search icon button |

## 6. Color/Token Mapping

| Element | Figma Value | Primitive | Semantic Role |
|---|---|---|---|
| Nav bg | #FFFFFF | shade-01 | surface |
| Nav border | #DDDDDD | neutral-03 | border |
| Search pill border | #EBEBEB | neutral-02 | — (use primitive directly via token) |
| Search pill shadow | 0px 4px 2px rgba(0,0,0,0.04) | — | synthesized shadow |
| Active label text | #222222 | shade-02 | text |
| Placeholder text | #5E5E5E / #717171 | neutral-08 / neutral-07 | text-tertiary / text-secondary |
| Search button bg | #FF385C | primary-02 | primary |
| Expanded nav border | #D3D3D3 | neutral-04 | border-strong |
| Divider lines | #DDDDDD | neutral-03 | border |

## 7. Icons

| Icon | Size | Colors |
|---|---|---|
| Search (magnifying glass) | 16×16 (in 32px button) | White on Primary bg |
| Globe | 16×16 | #222222 stroke |
| Menu (hamburger) | 16×16 | #222222 stroke |
| User avatar | 30×30 | Grey circle + person silhouette |
| Notification dot | 10×10 | Primary 02 #FF385C |
| Chevron down | 24×24 (rotated line) | #222222 stroke |

## 8. Public API

### Navigation

| prop | Type | Default | Description |
|---|---|---|---|
| variant | "main" \| "stays" \| "expandedStays" | "main" | Navigation layout variant |
| onSearchClick | () => void | — | Search button click |
| onAnywhereClick | () => void | — | "Anywhere" click |
| onAnyWeekClick | () => void | — | "Any week" click |
| onAddGuestsClick | () => void | — | "Add guests" click |
| onLoginClick | () => void | — | Login/menu click |
| onHostClick | () => void | — | "Become a Host" click |
| className | string | — | Additional CSS classes |

## 9. Q&A

No open questions.

## 10. Verification Plan

| Check | Method |
|---|---|
| 3 nav variants render correctly | Storybook stories + ai:check |
| Icons render correctly | DOM inspection + screenshots |
| Token usage (no hardcoded colors) | ds:guard G1 |
| TypeScript compiles | typecheck |
| Stories play functions pass | ai:verify |

## 11. User Review

- Component name: Navigation
- 3 variants: main (full nav bar), stays (compact pill), expandedStays (expanded search pill)
- Logo: text "airbnb" placeholder (actual SVG logo asset not available)
- All icons drawn inline from Figma SVG geometry
- Approved revision: pending
