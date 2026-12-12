---
kind: component
component: DsButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# DsButton Component — Airbnb UI Kit

## 1. Request and Rules

- Task: Implement Figma node 232:1522 "Buttons" section — Primary, Secondary, Tertiary buttons + Links
- The existing `Button` component (src/components/Button/) has different variants (primary=rose, secondary=outline, etc.) that don't match Figma. This is a new `DsButton` component.
- Read: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- Figma: QG0juLXifhxoAwyjRksjNZ / 232:1522, 2026-12-10, MCP get_design_context
- Tokens: tokens.css latest (23 semantic roles)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Component role | Figma "Buttons" section, 3 button types + links | Action buttons for Airbnb UI — primary (gradient), secondary (solid black), tertiary (outlined) | confirmed |
| Clickable | Native `<button>` element | Standard button behavior with onClick | confirmed |
| Keyboard/focus | Focus state shown in Figma (2px border) | Native focus-visible outline | confirmed |
| Disabled | Disabled state shown (#DDDDDD bg) | Native disabled attribute | confirmed |
| Loading | Loading state shown in Figma | Spinner + disabled interaction | confirmed |

## 3. Existing Components and Scope

- New component: `src/components/DsButton/DsButton.tsx`, `.css`, `.stories.tsx`, `index.ts`
- Does NOT modify existing `src/components/Button/` (different variant system)
- Uses existing tokens only

## 4. Nested Parts

No nested kit components. Icons are optional inline SVGs.

| Figma instance | Original component/set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| All button instances | — | — | Buttons section | none — self-contained | confirmed |

## 5. Variants

| Variant | Size | Default BG | Default Text | Hover | Disabled |
|---|---|---|---|---|---|
| Primary Full Width | 520×47, 16pt | Gradient #D33753→#C72D65 | White #FFFFFF | Reversed gradient | — |
| Primary Small | ~91×48, 13pt, px-24 py-16 | Same gradient | White | Reversed gradient | #DDDDDD bg, white text |
| Secondary Full Width | 520×47, 16pt | #222222 | White | — | — |
| Secondary Small | ~91×48, 13pt | #222222 | White | — | — |
| Tertiary Full Width | 520×47, 16pt | White, #222222 border | #222222 | — | — |
| Tertiary Small | ~91×48, 13pt | White, #222222 border | #222222 | — | — |
| Link Subtle Medium | auto, 14pt | — | #222222 | — | — |
| Link Subtle Small | auto, 12pt underlined | — | #222222 | — | — |
| Link Legal Small | auto, 12pt underlined | — | #004CC4 (link) | — | — |

## 6. Color/Token Mapping

| Element | Figma Value | Primitive | Semantic Role |
|---|---|---|---|
| Primary gradient | #D33753→#C72D65 | — | CSS linear-gradient (Figma radial not expressible in tokens) |
| Primary text | #FFFFFF | shade-01 | on-primary |
| Secondary bg | #222222 | shade-02 | text |
| Secondary text | #FFFFFF | shade-01 | on-primary |
| Tertiary bg | #FFFFFF | shade-01 | surface |
| Tertiary border/text | #222222 | shade-02 | text |
| Disabled bg | #DDDDDD | neutral-03 | surface-disabled |
| Link legal text | #004CC4 | link | text-link |
| Link subtle text | #222222 | shade-02 | text |
| Focus ring | #222222 | shade-02 | text |

## 7. Icons

Optional leading/trailing icons via `Icon` kit component. No built-in icons.

## 8. Public API

### DsButton

| prop | Type | Default | Description |
|---|---|---|---|
| variant | "primary" \| "secondary" \| "tertiary" | "primary" | Button style variant |
| size | "fullWidth" \| "small" | "fullWidth" | Size variant |
| disabled | boolean | false | Disabled state |
| loading | boolean | false | Loading state (shows spinner, disables interaction) |
| children | ReactNode | — | Button label text |
| onClick | () => void | — | Click handler |
| className | string | — | Additional CSS classes |

### DsLink

| prop | Type | Default | Description |
|---|---|---|---|
| variant | "subtle" \| "legal" | "subtle" | Link style |
| size | "medium" \| "small" | "medium" | Text size (14pt medium, 12pt small) |
| children | ReactNode | — | Link text |
| onClick | () => void | — | Click handler |
| icon | ReactNode | — | Optional trailing icon |

## 9. Q&A

No open questions.

## 10. Verification Plan

| Check | Method |
|---|---|
| 3 button variants render correctly | Storybook stories + ai:check |
| 2 link variants render correctly | Storybook stories |
| Disabled/loading states work | Storybook play functions |
| Token usage (no hardcoded colors) | ds:guard G1 |
| TypeScript compiles | typecheck |
| Stories play functions pass | ai:verify |

## 11. User Review

- Component name: DsButton (to avoid conflict with existing Button)
- Primary gradient: CSS linear-gradient approximating Figma radial (radial not expressible in CSS tokens)
- Approved revision: pending
