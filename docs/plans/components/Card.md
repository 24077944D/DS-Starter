---
kind: component
component: Card
components: [Card, ReservationCard, ReservationConfirmationCard]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QG0juLXifhxoAwyjRksjNZ/Airbnb-UI-Kit--Community-?node-id=232-1780&m=dev
facts_complete: true
open_questions: 0
---

# Card Components — Airbnb UI Kit

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 232:1780 "Cards" 섹션의 6개 Card 변형 구현
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: QG0juLXifhxoAwyjRksjNZ / 232:1780, 2026-12-09, MCP get_design_context (6개 인스턴스 개별 조회)
- 대상 코드·토큰 기준 버전: tokens.css (pnpm ds:figma 후 최신, 7개 새 primitive 추가됨)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Cards" 섹션, 6개 Card 인스턴스 | 숙소 리스팅·예약·확인 정보를 표시하는 복합 컴포넌트 | confirmed |
| 누를 수 있는 영역 | Figma에 클릭 영역 명시 없음 | Card 전체가 클릭 가능한 링크/버튼으로 사용될 수 있음 (onCardClick prop) | confirmed |
| 클릭/선택/열림 동작 | Figma 정적 이미지 | 호스트는 onCardClick, 하트 아이콘은 onFavoriteClick 콜백 제공 | confirmed |
| 키보드·포커스 범위 | Figma 정적 이미지 | Card 전체에 tabindex=0 + Enter 활성화, 하트/닫기 버튼은 별도 포커스 | confirmed |
| disabled 동작 | Figma에 disabled 상태 없음 | disabled prop 미제공 (필요시 추가) | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Card/Card.tsx` — 단순 제네릭 컨테이너 (children만 렌더링)
- 기존 props·stories에서 확인한 지원 범위: className, children, HTMLAttributes<HTMLDivElement>
- 기존 원본 수정 또는 새 부품이 필요한 이유: 기존 Card는 Figma 디자인과 무관한 제네릭 컨테이너. Airbnb Card로 전면 교체 필요.
- 변경할 파일:
  - `src/components/Card/Card.tsx` — 전면 재작성
  - `src/components/Card/Card.css` — 전면 재작성
  - `src/components/Card/Card.stories.tsx` — 전면 재작성
  - `src/components/Card/Card.figma.tsx` — 업데이트
  - `src/components/Card/index.ts` — export 추가 (ReservationCard, ReservationConfirmationCard)
  - `src/components/Card/ReservationCard.tsx` — 신규 파일
  - `src/components/Card/ReservationCard.css` — 신규 파일
  - `src/components/Card/ReservationConfirmationCard.tsx` — 신규 파일
  - `src/components/Card/ReservationConfirmationCard.css` — 신규 파일
- 승인된 변경에서 영향받는 기존 사용처: 기존 Card를 사용하는 모든 페이지/컴포넌트 — 교체 후 확인 필요

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| heart icon (238:2496 등) | unknown (SVG asset) | none | Default, Discount, Map, ReservationConfirmation | none — drawn inline SVG from Figma geometry | confirmed |
| star icon (238:2506 등) | unknown (SVG asset) | none | Default, Discount, Map, Reservation, ReservationConfirmation | none — drawn inline SVG from Figma geometry | confirmed |
| carousel dots (238:2508 등) | unknown (SVG asset) | none | Default, Discount, Map | none — drawn inline SVG from Figma geometry | confirmed |
| close icon (238:2539) | Icon (kit) | close | Map | `Icon { name="close" size="md" }` | confirmed |
| Reserve button | Button (kit) | primary | Reservation | `Button { variant="primary" size="l" }` | confirmed |
| Superhost badge | — | — | Discount, ReservationConfirmation | none — text label with border styling | confirmed |
| aircover logo (238:2436) | unknown (SVG asset) | none | ReservationConfirmation | none — drawn inline SVG from Figma geometry | confirmed |

- Confirmed absence of nested instances and evidence: Sleep Card has no nested kit components — only image placeholder + text.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card 303×387 | get_design_context | 정적 (hover/focus 없음) | Card variant="default" | — | heart, star, carousel dots | Card.tsx | confirmed |
| 238:2379 Sleep Card 319×268 | get_design_context | 정적 | Card variant="sleep" | no heart, no price, no star, no carousel | none | Card.tsx | confirmed |
| 238:2461 Discount Card 324×429 | get_design_context | 정적 | Card variant="discount" | +Superhost badge, strikethrough price, total price | heart, star, carousel dots | Card.tsx | confirmed |
| 238:2517 Map Card 327×289 | get_design_context | 정적 | Card variant="map" | close button, white bottom strip, condensed layout | heart, star, carousel dots, close | Card.tsx | confirmed |
| 238:2383 Reservation Card 373×532 | get_design_context | 정적 | ReservationCard | border + shadow, price header, date/guest selector, Reserve button, price breakdown | star | ReservationCard.tsx | confirmed |
| 238:2420 Reservation Confirmation Card 477×509 | get_design_context | 정적 | ReservationConfirmationCard | border + shadow, thumbnail, title, rating, Superhost, aircover, price details | star | ReservationConfirmationCard.tsx | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Figma에 focus 상태 없음. Card 전체에 `:focus-visible` outline 적용 (기존 Card 패턴 유지).
- Figma에 실제로 없는 상태·조합: hover, active, disabled, loading — 모두 미제공.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음. 6개 인스턴스 모두 get_design_context로 완전 조회.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 이미지 플레이스홀더 배경 | #B0B0B0 | neutral-06 | **image-placeholder** (신규 역할) | var(--color-image-placeholder) | — | 새 역할 필요 — Q-01 |
| 기본 텍스트 (제목, 가격) | #222222 | shade-02 | text | var(--color-text) | ✓ | 기존 역할 |
| 보조 텍스트 (부제목, 날짜) | #5E5E5E | neutral-08 | **text-tertiary** (신규 역할 제안) | var(--color-text-tertiary) | — | Neutral 08 (#5E5E5E)은 기존 text-secondary (#717171)보다 진함. 새 역할 필요 — Q-01 |
| 보조 텍스트 (Reservation Card 라벨) | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | 기존 역할 |
| 카드 배경 (Reservation, Confirmation) | #FFFFFF | shade-01 | surface | var(--color-surface) | ✓ | 기존 역할 |
| 카드 테두리 (Reservation, Confirmation) | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | 기존 역할 |
| 할인 가격 (green) | #008A05 | discounts | **success** | var(--color-success) | ✓ | 기존 success 역할과 값 일치 |
| Reserve 버튼 배경 | 그라데이션 (Primary 02 기반) | primary | primary | var(--color-primary) | ✓ | Button primary 사용 |
| Reserve 버튼 텍스트 | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | 기존 역할 |
| 카드 그림자 (Reservation, Confirmation, Map) | 0px 6px 16px #0000001F | elevation-03 | — | var(--shadow-elevation-03) | ✓ | tokens.css에 이미 변환됨 |
| 하트 아이콘 (outline) | #FFFFFF | shade-01 | on-primary (아이콘) | var(--color-on-primary) | ✓ | — |
| 별 아이콘 (filled) | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| 스트라이크스루 가격 | #5E5E5E | neutral-08 | text-tertiary | var(--color-text-tertiary) | — | Q-01 |
| close 버튼 배경 | #222222 30% | shade-02 - 30% | — | rgba(34,34,34,0.30) | — | primitive로 존재, 역할 미지정 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: Default/Sleep/Discount/Map/Map Card는 배경 없음 (transparent). Reservation/Confirmation은 white surface + border + shadow.
- 같은 값의 후보가 여러 개일 때 선택 근거: Neutral 08 (#5E5E5E)은 Figma에서 subtitle/dates/strikethrough에 사용. Neutral 07 (#717171)은 Reservation Card의 라벨에 사용. 둘은 서로 다른 역할.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유:
  - `image-placeholder`: Neutral 06 (#B0B0B0) — 기존 primitive 중 매핑 없음
  - `text-tertiary`: Neutral 08 (#5E5E5E) — 기존 text-secondary (#717171)보다 진해서 별도 역할 필요
- 토큰 생성 경로·검증 계획: Q-01 승인 후 `docs/plans/tokens.md` 수정 → `pnpm ds:apply-token-plan` 실행

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| heart outline | Figma SVG (f68c3df5...) | 24×24, stroke #FFFFFF, fill none | Default, Discount, Map, ReservationConfirmation | Sleep, Reservation | confirmed — inline SVG |
| star filled | Figma SVG (962426c6...) | 16×16, fill #222222 | Default, Discount, Map, Reservation, ReservationConfirmation | Sleep | confirmed — inline SVG |
| carousel dots | Figma SVG (bee15707...) | 49×6, 5 dots (1 filled + 4 outline) | Default, Discount, Map | Sleep, Reservation, ReservationConfirmation | confirmed — inline SVG |
| close | Icon kit (existing) | 16×16, stroke currentColor | Map | — | confirmed — Icon { name="close" } |
| aircover logo | Figma SVG (77042ce2...) | 67×14, multicolor | ReservationConfirmation | — | confirmed — inline SVG |

## 8. 공개 API와 실제 기능

### Card (variant: "default" | "sleep" | "discount" | "map")

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma 4개 리스팅 변형 | "default" \| "sleep" \| "discount" \| "map" | 렌더링 구조 분기 | — | confirmed |
| image | Figma 이미지 영역 | string (URL) or ReactNode | 이미지 플레이스홀더 또는 실제 이미지 렌더링 | — | confirmed |
| title | Figma 제목 텍스트 | string | variant별 위치에 렌더링 | — | confirmed |
| subtitle | Figma 부제목 텍스트 | string | variant별 위치에 렌더링 | — | confirmed |
| dates | Figma 날짜 텍스트 | string | variant별 위치에 렌더링 | — | confirmed |
| price | Figma 가격 | number | `$${price}` 포맷 | — | confirmed |
| priceUnit | Figma "night"等单位 | string | "night" (기본값) | — | confirmed |
| rating | Figma 별점 | number | star 아이콘 + 숫자 | — | confirmed |
| reviewCount | Figma 리뷰 수 | number | `(count)` 포맷 (Discount, ReservationConfirmation) | — | confirmed |
| originalPrice | Figma 스트라이크스루 가격 | number | Discount variant에서만 사용 | — | confirmed |
| totalPrice | Figma 총 가격 | number | Discount variant에서만 사용 | — | confirmed |
| badge | Figma 뱃지 텍스트 | string | "Superhost" (Discount, ReservationConfirmation) | — | confirmed |
| isFavorite | 하트 아이콘 상태 | boolean | 하트 fill/outline 전환 | — | confirmed |
| onFavoriteClick | 하트 클릭 콜백 | () => void | 콜백 호출 | — | confirmed |
| onCloseClick | 닫기 버튼 콜백 | () => void | Map variant에서만 표시 | — | confirmed |
| onCardClick | 카드 전체 클릭 | () => void | Card 전체가 클릭 가능 | Enter 키 지원 | confirmed |

### ReservationCard

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| pricePerNight | Figma "$500" | number | `$${price}` 포맷 | — | confirmed |
| discountedPrice | Figma "$440" | number | — | — | confirmed |
| rating | Figma 별점 | number | — | — | confirmed |
| reviewCount | Figma 리뷰 수 | number | — | — | confirmed |
| checkIn | Figma 체크인 날짜 | string | — | — | confirmed |
| checkOut | Figma 체크아웃 날짜 | string | — | — | confirmed |
| guests | Figma 게스트 수 | number | — | — | confirmed |
| priceBreakdown | Figma 가격明细 | Array<{label: string, value: number, isDiscount?: boolean}> | — | — | confirmed |
| total | Figma 총액 | number | — | — | confirmed |
| onReserveClick | Reserve 버튼 콜백 | () => void | Button onClick | — | confirmed |

### ReservationConfirmationCard

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| thumbnail | Figma 썸네일 | string (URL) or ReactNode | — | — | confirmed |
| propertyType | Figma "Entire cabin" | string | — | — | confirmed |
| title | Figma 제목 | string | — | — | confirmed |
| rating | Figma 별점 | number | — | — | confirmed |
| reviewCount | Figma 리뷰 수 | number | — | — | confirmed |
| isSuperhost | Superhost 뱃지 | boolean | — | — | confirmed |
| priceBreakdown | Figma 가격明细 | Array<{label: string, value: number}> | — | — | confirmed |
| total | Figma 총액 | number | — | — | confirmed |
| currency | Figma "USD" | string | "USD" | — | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Neutral 06 (#B0B0B0)과 Neutral 08 (#5E5E5E)의 토큰 역할. Neutral 08은 기존 text-secondary (#717171)보다 진함. | 1. 새 역할 추가: image-placeholder=Neutral 06, text-tertiary=Neutral 08 (tokens.md 수정 필요) — Recommended / 2. 기존 역할 재매핑 / 3. 역할 없이 primitive 직접 참조 | 새 역할 추가: image-placeholder=Neutral 06, text-tertiary=Neutral 08 (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 6개 Card 변형 렌더링 | Figma 스크린샷과 일치 (색/크기/레이아웃/아이콘) | Storybook stories + `pnpm ai:check Card` | — |
| 아이콘 geometry | heart/star/carousel dots/close SVG가 Figma 원본과 일치 | DOM inspection + 스크린샷 비교 | — |
| 토큰 참조 | 모든 색이 semantic 토큰 사용 (primitive 직접 참조 금지) | `pnpm ds:guard` G1 검사 | — |
| ReservationCard Reserve 버튼 | Button { variant="primary" } 사용 | DOM inspection (data-testid="ds-button") | — |
| Map Card close 버튼 | Icon { name="close" } 사용 | DOM inspection (data-testid="ds-icon") | — |
| Discount Card strikethrough | originalPrice에 line-through 스타일 적용 | computed style 확인 | — |
| 클릭 콜백 | onCardClick, onFavoriteClick, onCloseClick, onReserveClick 동작 | Storybook play fn() 어설션 | — |
| 타입 체크 | TypeScript 컴파일 오류 없음 | `pnpm typecheck` | — |
| DS guard | G1-G16 규칙 위반 없음 | `pnpm ds:guard` | — |

필수 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
  - Structure: One Card + 2 sub-components (Card for Default/Sleep/Discount/Map, separate ReservationCard, ReservationConfirmationCard)
  - Icons: Draw SVGs from Figma (heart, star, carousel dots, aircover inline; close from Icon kit)
  - Reserve button: Use existing Button { variant="primary" }
  - Name: Card (replace existing)
- 승인한 revision:
- 구현 전에 남은 조건: Q-01 토큰 역할 결정
