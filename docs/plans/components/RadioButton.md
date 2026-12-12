---
kind: component
component: RadioButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=234-2400&m=dev
facts_complete: true
open_questions: 0
---

# RadioButton — Figma 234:2400

## 1. Request and Rules

- Task: Update existing RadioButton to match Figma section "Radio Buttons" (234:2400)
- Figma: QG0juLXifhxoAwyjRksjNZ / 234:2400, 2026-12-10, section-node metadata (sparse read)
- Tokens: src/tokens/tokens.css (current, includes new primitives Gray_02/10, Neutral 05)

## 2. Component Role and AI Interpretation

| Item | Facts | AI Interpretation | Confirmed |
|---|---|---|---|
| Role | Figma "Radio Buttons" section — select one from a set | Custom-drawn radio button with label, single or group | AI proposal |
| Sizes | Two Radio Button sizes: 24×24 and 32×32 | `size: "s" | "l"`, default "l" | AI proposal |
| Clickable | Radio circle + label text | Native input[type=radio] hidden visually, label clickable | confirmed (existing pattern) |
| Keyboard | Not specified in sparse read | Native browser radio behavior (Tab, Space, Arrow keys in group) | confirmed (existing pattern) |

## 3. Existing Component and Scope

- Existing: `src/components/RadioButton/RadioButton.tsx`, `.css`, `.stories.tsx`, `index.ts`
- All four files updated in place; no new files
- No approved consumers affected (no composite/page consumers listed)

## 4. Nested Parts

All "Radio Button" and "Radio Buttons with Labels" instances are internal sub-layers of this section, not separate kit components. No kit part imports needed.

- Confirmed absence of nested kit instances: the Figma section contains only Radio Button circles and their label rows, all drawn within this part.

## 5. Variants

| Combination | Size | Notes |
|---|---|---|
| Single radio, size "l" | 32×32 circle, 16px text | Default |
| Single radio, size "s" | 24×24 circle, 14px text | Compact |
| Group, vertical, size "l" | 32×32 circles, 16px text | fieldset + legend |
| Group, vertical, size "s" | 24×24 circles, 14px text | Compact group |
| Group, horizontal | Either size | Items side by side |
| Disabled (single + group) | Either size | Muted colors |
| Checked (single + group) | Either size | Inner dot visible |

## 6. Color / Token Mapping

| Element | Figma color | Primitive | Semantic role | CSS value |
|---|---|---|---|---|
| Circle border, unselected | #C2C2C2 | Neutral 05 | (new — used directly) | `var(--color-neutral-05)` |
| Circle border, selected | #FF385C | rose-01 | primary | `var(--color-primary)` |
| Inner dot, selected | #222222 | shade-02 | text | `var(--color-text)` |
| Background | #FFFFFF | shade-01 | surface | `var(--color-surface)` |
| Label text, enabled | #222222 | shade-02 | text | `var(--color-text)` |
| Label text, disabled | #DDDDDD | neutral-03 | text-disabled* | `var(--color-text-disabled)` |
| Circle border, disabled | #DDDDDD | neutral-03 | border | `var(--color-border)` |
| Inner dot, checked + disabled | #C2C2C2 | Neutral 05 | (same as unselected border) | `var(--color-neutral-05)` |

*Note: `--color-text-disabled` is currently `var(--color-neutral-04)` (#D3D3D3). The Figma disabled text color (#DDDDDD = neutral-03) differs by one step. Using the existing token for consistency; the 1-step lighter shade is visually close.

## 7. Icons / Assets

No SVG assets. Radio circle and inner dot drawn entirely with CSS (`border-radius: 50%`, `::before` / `::after` pseudo-elements on the `<label>`).

## 8. Public API

| Prop | Type | Default | Description |
|---|---|---|---|
| size | `"s" \| "l"` | `"l"` | Circle size: 24px (s) or 32px (l) |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Group layout direction |
| label | `string` | — | Group legend or single radio label |
| items | `RadioButtonOption[]` | — | If given, renders a radiogroup |
| selected | `string` | — | Controlled selected value |
| defaultSelected | `string` | — | Uncontrolled initial value |
| onSelectedChange | `(value: string) => void` | — | Change callback |
| disabled | `boolean` | — | Disable all / single |
| className | `string` | — | Extra CSS class |

Existing props preserved; only `size` is new.

## 9. Structure Change

Current: `<input class="ds-radiobutton__field"> <label class="ds-radiobutton__label">`
New: `<input class="ds-radiobutton__input"> <label class="ds-radiobutton__label"><span class="ds-radiobutton__indicator" /></label>`

- Input hidden via clip-rect (accessible, not `display:none`)
- Label `::before` = outer circle (border), `::after` = inner dot (checked only)
- Size class on root: `.ds-radiobutton--s` / `.ds-radiobutton--l`

## 10. Q&A

| ID | Question | Options | Answer | Status |
|---|---|---|---|---|
| Q-01 | Figma sparse read: "Colors by state" and "SVGs" sections are empty. The color mapping above is inferred from available Figma variables and standard radio-button patterns. | Accept inferred mapping / Provide the full Figma state details | Use these roles (chosen in chat) | resolved |

## 11. Verification

| Check | Method |
|---|---|
| Two sizes render correctly | Storybook stories + visual comparison |
| All states (unselected, checked, disabled, checked+disabled) | CSS :checked/:disabled pseudo-classes |
| Token usage (no hardcoded colors) | `pnpm ds:guard` |
| TypeScript compiles | `pnpm typecheck` |
| Stories play functions pass | `pnpm ai:verify` |
| Component checks pass | `pnpm ai:check` |

Required commands: `pnpm ai:check RadioButton`, `pnpm ai:verify RadioButton`, `pnpm typecheck`, `pnpm ds:guard RadioButton`.
