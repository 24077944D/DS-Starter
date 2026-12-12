---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-3963&m=dev
facts_complete: true
open_questions: 0
---

# Tabs — Figma 234:3963

## 1. Request and Rules

- Task: Update existing Tabs to match Figma section "Tabs" (234:3963)
- Figma: QG0juLXifhxoAwyjRksjNZ / 234:3963, 2026-12-10, section-node metadata
- Tokens: src/tokens/tokens.css (current)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Role | Figma "Tabs" section — switch between content panels | Tab bar with two visual styles: underline and pill | AI proposal |
| Variants | "Underline Tabs" (16 instances) + "Pill Tabs" (3 instances, 310×41 each) | variant: "line" | "pill" (replace existing "contained") | AI proposal |
| Text | 14px semibold (Body Copy/14pt Semibold) | font-size: var(--text-body-1), font-weight: var(--font-weight-medium) | AI proposal |
| Clickable | Tab buttons switch panels | Native button + WAI-ARIA tabs pattern (existing) | confirmed |
| Keyboard | Not specified in sparse read | Arrow keys + Home/End (existing roving tabindex) | confirmed |

## 3. Existing Component and Scope

- Existing: `src/components/Tabs/Tabs.tsx`, `.css`, `.stories.tsx`, `index.ts`
- All four files updated in place
- **Breaking change:** `TabsVariant` type changes from `"line" | "contained"` to `"line" | "pill"` — no approved consumers affected

## 4. Nested Parts

All "Underline Tabs" and "Pill Tabs" instances are internal sub-layers of this section, not separate kit components.

- Confirmed absence of nested kit instances.

## 5. Variants

| Combination | Notes |
|---|---|
| Line, horizontal | Underline indicator, tab bar with bottom border |
| Pill, horizontal | Rounded pill buttons in a container |
| Disabled (both) | Muted text, not-allowed cursor |
| Hover (both) | Darkened text / subtle background |
| Focus (both) | Focus-visible outline |

## 6. Color / Token Mapping

| Element | Figma color | Token | CSS value |
|---|---|---|---|
| Tab text, active | #222222 | shade-02 | `var(--color-text)` |
| Tab text, inactive | #717171 | neutral-07 | `var(--color-text-secondary)` |
| Tab text, disabled | #D3D3D3 | neutral-04 | `var(--color-text-disabled)` |
| Underline indicator | #222222 | shade-02 | `var(--color-text)` |
| Tab bar border | #EBEBEB | neutral-02 | `var(--color-neutral-02)` |
| Pill bg, container | #EBEBEB | neutral-02 | `var(--color-neutral-02)` |
| Pill bg, active | #222222 | shade-02 | `var(--color-text)` |
| Pill text, active | #FFFFFF | shade-01 | `var(--color-surface)` |
| Pill bg, hover | #D3D3D3 | neutral-04 | `var(--color-border)` |
| Surface | #FFFFFF | shade-01 | `var(--color-surface)` |

## 7. Icons / Assets

No SVGs. Both variants are pure CSS.

## 8. Public API

| Prop | Type | Default | Description |
|---|---|---|---|
| variant | `"line" \| "pill"` | `"line"` | Visual style |
| size | `"sm" \| "md"` | `"md"` | Tab size |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Layout direction |
| items | `TabItem[]` | — | Tab definitions |
| defaultTab | `string` | — | Initial selected tab |
| onTabChange | `(id: string) => void` | — | Change callback |
| label | `string` | — | Accessible label for tablist |

## 9. Changes from Existing

| What | Before | After |
|---|---|---|
| Variant type | `"line" \| "contained"` | `"line" \| "pill"` |
| Active tab color | `var(--color-primary)` | `var(--color-text)` |
| Underline indicator color | `var(--color-primary)` | `var(--color-text)` |
| Tab bar border | `var(--color-border)` | `var(--color-neutral-02)` |
| Tab font size | `var(--text-body-2)` (12px) | `var(--text-body-1)` (14px) |
| "contained" CSS | Bordered tabs with primary fill | Replaced by "pill" (rounded buttons in neutral-02 container) |

## 10. Q&A

No open questions. All nested instances resolved as internal sub-layers.

## 11. Verification

| Check | Method |
|---|---|
| Two variants render correctly | Storybook stories + visual comparison |
| All states (active, inactive, hover, disabled, focus) | CSS pseudo-classes |
| Token usage | `pnpm ds:guard` |
| TypeScript | `pnpm typecheck` |
| Stories play | `pnpm ai:verify` |
| Component checks | `pnpm ai:check` |
