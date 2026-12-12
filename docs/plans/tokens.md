---
kind: tokens
revision: 7
status: approved
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=235-2442&m=dev
palette_hash: e2d223f72664bf463d15de24cc60a3968af34efb00184a948726b451029267cf
content_hash: e73f7a42aa22d264b19c5888e517a861163d2c531d033ad8511835f57af355ff
open_questions: 0
---
# Color role plan — Airbnb UI Kit

Figma file/node: QG0juLXifhxoAwyjRksjNZ / 235:2442, imported 2026-11-19.
Typography defaults unchanged — no typography plan needed.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 235:2442 | #FFFFFF | Lightest — main page background |
| surface | shade-01 | 235:2442 | #FFFFFF | Card/content background, same as bg |
| surface-raised | neutral-03 | 235:2442 | #DDDDDD | Slightly darker — elevated surface distinction |
| border | neutral-04 | 235:2442 | #D3D3D3 | Mid-light — subtle borders |
| border-strong | neutral-07 | 235:2442 | #717171 | Higher contrast — prominent borders |
| text | shade-02 | 235:2442 | #222222 | Darkest — maximum readability |
| text-secondary | neutral-07 | 235:2442 | #717171 | Medium gray — secondary text |
| text-disabled | neutral-04 | 235:2442 | #D3D3D3 | Light gray — disabled/faint text |
| primary | rose-01 | 235:2442 | #FF385C | Airbnb brand red/pink — primary action color |
| primary-hover | rose-02 | 235:2442 | #E00B41 | Darker shade for hover state |
| primary-active | shade-02 | 235:2442 | #222222 | No darker primitive available |
| on-primary | shade-01 | 235:2442 | #FFFFFF | White text on dark primary |
| danger | red-01 | 235:2442 | #DC2626 | Student-provided red for error/destructive actions |
| success | green-01 | 235:2442 | #008A00 | Student-provided green for success/confirmation |
| warning | orange-01 | 235:2442 | #FF7A00 | Student-provided orange for caution/warning |
| info | blue-01 | 235:2442 | #0066FF | Student-provided blue for informational messages |
| image-placeholder | neutral-06 | 232:1780 | #B0B0B0 | Image placeholder background in Card variants |
| text-tertiary | neutral-08 | 232:1780 | #5E5E5E | Subtitles, dates, strikethrough price — darker than text-secondary |
| accent | accent-02 | 235:2642 | #D03660 | Callout icon stroke — primary accent color |
| accent-subtle | accent-01 | 235:2642 | #F6D7DF | Callout icon fill background — light accent tint |
| text-error | error-02 | 235:2642 | #C13515 | Canceled/error label text in Callouts |
| text-link | link | 232:1522 | #004CC4 | Legal link text color in Buttons/Links |
| surface-disabled | neutral-03 | 232:1522 | #DDDDDD | Disabled button background |
| chip-accent | primary-01 | 234:2569 | #F6475F | Map Chip favorited heart icon color |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 11.71:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 3.59:1 | warning |
| text-disabled | bg | 1.50:1 | disabled (exempt) |
| text-disabled | surface | 1.50:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.10:1 | disabled (exempt) |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.48:1 | pass |
| text-tertiary | surface-raised | 4.77:1 | pass |
| text-error | bg | 5.54:1 | pass |
| text-error | surface | 5.54:1 | pass |
| text-error | surface-raised | 4.08:1 | warning |
| text-link | bg | 7.42:1 | pass |
| text-link | surface | 7.42:1 | pass |
| text-link | surface-raised | 5.46:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 4.89:1 | pass |
| on-primary | primary-active | 15.91:1 | pass |
| danger | bg | 4.83:1 | pass |
| danger | surface | 4.83:1 | pass |
| warning | bg | 2.61:1 | warning |
| warning | surface | 2.61:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 4.83:1 | pass |
| info | surface | 4.83:1 | pass |
<!-- token-contrast:end -->

## Q&A

Q: Use these semantic role mappings for the 12 roles that have Figma primitives? For danger/success/warning/info (no Figma color source), leave them unbound for now. → A: Use these roles (AI proposal, chosen in chat)

Q: The token plan script requires all 16 roles. Figma has no chromatic primitives for danger/success/warning/info. How to proceed? → A: Student provided hex values: danger=#DC2626, success=#008A00, warning=#FF7A00, info=#0066FF (chosen in chat). Added as primitives red-01, green-01, orange-01, blue-01.

## 학생 검토

- Q: … → A: Use these roles (AI proposal, chosen in chat)
- `pnpm ds:apply-token-plan --prepare`로 대비표와 해시를 고정한다. 이 명령은 승인하지 않는다.
- 승인 후 내용 변경은 새 revision과 재검토가 필요하다.
