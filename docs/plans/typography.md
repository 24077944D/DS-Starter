---
kind: typography
revision: 6
status: approved
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=245-3517&m=dev
typography_hash: 042c4eed0da32e531bc821e32a1ae6e0ecbea15505c9fe8fca66335067ac2ea8
base_hash: 0bbe81e2de29142dbda4ea833da4fd3e452fc54203abd0f1c05b2b1e36273fac
content_hash: 977686c869a8d3463d4719fcd63d9fc0138d297799cbd6fde3ce67e68725a67c
open_questions: 0
font_check: confirmed
---

# Typography plan — Airbnb UI Kit

Figma file/node: QG0juLXifhxoAwyjRksjNZ / 245:3517, imported 2026-11-19.
Font: SF Pro (with system-ui fallback).
Line-height unit: 100 = 100% = 1.0 unitless ratio (confirmed by user).
Style mapping: 12pt→body-2, 14pt→body-1, 22pt→title (confirmed by user).

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --font-sans | Body Copy/14pt Regular | family | SF Pro | - | 대표 글꼴. 시스템 폴백 유지 |
| --text-body-2 | Body Copy/12pt Regular | size | 12 | - | 12pt → body-2 매핑 |
| --text-body-1 | Body Copy/14pt Regular | size | 14 | - | 14pt → body-1 매핑 |
| --text-title | Header/22pt Regular | size | 22 | - | 22pt → title 매핑 |
| --font-weight-medium | Header/22pt Semibold | weight | 590 | - | Figma Semibold = 590. title에서 사용 |
| --leading-normal | Body Copy/14pt Regular | lineHeight | 100 | percent | Figma lineHeight 100 = 100% = unitless 1.0 |
| --leading-tight | Header/22pt Regular | lineHeight | 100 | percent | Figma lineHeight 100 = 100% = unitless 1.0 |
<!-- typography-mappings:end -->

## Q&A

Q: The Figma file uses 'SF Pro' as the font family. Should --font-sans be set to 'SF Pro'? → A: Yes, use SF Pro with system-ui fallback (chosen in chat)

Q: The Figma line-height values of '100' have no unit. What unit are they? → A: Percentage — 100% = 1.0 unitless ratio (chosen in chat)

Q: Which Figma styles map to the 3 starter text roles? → A: 12pt→body-2, 14pt→body-1, 22pt→title (chosen in chat)

## Impact

- --font-sans: system-ui → "SF Pro", system-ui, -apple-system, sans-serif (affects ALL components)
- --text-body-2: 14px → 12px (smaller small body text)
- --text-body-1: 16px → 14px (smaller default body text)
- --text-title: 20px → 22px (larger title, matches Header/22pt)
- --font-weight-medium: 500 → 590 (bolder title text, matches Figma Semibold)
- --leading-normal: 1.5 → 1.0 (tighter body line height)
- --leading-tight: 1.25 → 1.0 (tighter title line height)

Components affected: Text (all variants), and any component using these tokens.
