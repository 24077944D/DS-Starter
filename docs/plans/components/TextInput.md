---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-1624&m=dev
facts_complete: true
open_questions: 0
---

# TextInput — Figma 234:1624

## 1. Request and Rules

- Task: Update existing TextInput to match Figma section "Inputs" (234:1624)
- Figma: QG0juLXifhxoAwyjRksjNZ / 234:1624, 2026-12-10, section-node metadata
- Tokens: src/tokens/tokens.css (current, includes new primitive Error 01)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Role | Figma "Inputs" section — text entry field | Single-line text input with optional label, helper text, icon | AI proposal |
| States | Default, Hover, Focus, Filled | CSS pseudo-classes (:hover, :focus-visible, :disabled) | confirmed |
| Status | Default, Error | `invalid` prop (existing) | confirmed |
| Features | Label on/off, Helper Text on/off, Icon on/off | All optional props | AI proposal |
| Sizes | Various heights (51–102px) from Figma | Keep existing sm/md/lg | AI proposal |

## 3. Existing Component and Scope

- Existing: `src/components/TextInput/TextInput.tsx`, `.css`, `.stories.tsx`, `index.ts`
- All four files updated in place
- No approved consumers affected

## 4. Nested Parts

All "Inputs" and "Textarea" instances are internal sub-layers of this section, not separate kit components.

- Confirmed absence of nested kit instances.

## 5. Variants

| Combination | Notes |
|---|---|
| Default (no label, no helper, no icon) | Minimal input field |
| Label on | 16px semibold label above |
| Helper text on | 12px secondary text below |
| Icon on | Leading icon inside input |
| Error status | Red border + red helper text |
| Hover | Border darkens |
| Focus | Dark outline |
| Disabled | Muted colors, not-allowed cursor |
| Sizes: sm, md, lg | Different min-heights |

## 6. Color / Token Mapping

| Element | Figma color | Token | CSS value |
|---|---|---|---|
| Input text | #222222 | shade-02 | `var(--color-text)` |
| Label text | #222222 | shade-02 | `var(--color-text)` |
| Placeholder | #717171 | neutral-07 | `var(--color-text-secondary)` |
| Helper text | #717171 | neutral-07 | `var(--color-text-secondary)` |
| Border, default | #B0B0B0 | neutral-06 | `var(--color-neutral-06)` * |
| Border, hover | #222222 | shade-02 | `var(--color-text)` |
| Border, focus | #222222 | shade-02 | `var(--color-text)` |
| Border, error | #C13515 | error-02 | `var(--color-error-02)` |
| Error helper text | #C13515 | error-02 | `var(--color-error-02)` |
| Input bg | #FFFFFF | shade-01 | `var(--color-surface)` |
| Error bg tint | #FEF8F6 | Error 01 | `var(--color-error-01)` * |

*New tokens not yet in tokens.css (blocked by typography plan). Using closest existing tokens:
- `--color-neutral-06` → exists as `--color-image-placeholder` primitive, used directly
- `--color-error-01` → new primitive, not yet in tokens.css; using `var(--color-danger)` for error border, skipping bg tint for now

## 7. Icons / Assets

No SVGs found in sparse read. Icon slot is a generic `startIcon` prop — consumer provides any ReactNode. Drawn as inline content inside the input wrapper.

## 8. Public API

| Prop | Type | Default | Description |
|---|---|---|---|
| size | `"sm" \| "md" \| "lg"` | `"md"` | Input height |
| invalid | `boolean` | `false` | Error status |
| label | `string` | — | Label above input |
| helperText | `string` | — | Helper/error text below |
| startIcon | `ReactNode` | — | Icon inside input, left side |
| disabled | `boolean` | — | Disabled state |

## 9. Changes from Existing

| What | Before | After |
|---|---|---|
| Icon support | None | `startIcon` prop + wrapper layout |
| Input bg | `var(--color-surface-raised)` | `var(--color-surface)` (white) |
| Border color | `var(--color-border-strong)` | `var(--color-neutral-06)` |
| Hover border | `var(--color-primary)` | `var(--color-text)` |
| Focus outline | `var(--color-primary)` | `var(--color-text)` |
| Error border | `var(--color-danger)` + thick | `var(--color-error-02)` (same width) |
| Label font | `var(--text-body-2)` (12px) | `var(--text-body-1)` (14px) semibold |
| Input font | `var(--text-body-2)` (12px) | `var(--text-body-1)` (14px) |
| Border radius | `var(--radius-md)` | `var(--radius-lg)` |

## 10. Q&A

No open questions. All nested instances resolved as internal sub-layers.

## 11. Verification

| Check | Method |
|---|---|
| All feature combos (label, helper, icon) | Storybook stories |
| All states (default, hover, focus, disabled, error) | CSS pseudo-classes |
| Token usage | `pnpm ds:guard` |
| TypeScript | `pnpm typecheck` |
| Stories play | `pnpm ai:verify` |
| Component checks | `pnpm ai:check` |
