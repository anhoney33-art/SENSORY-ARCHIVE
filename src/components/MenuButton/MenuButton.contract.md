# Menu Button 계약 (Contract)

> 이 문서는 사람과 AI가 `MenuButton`을 **같은 방식으로** 쓰기 위한 약속입니다.
> 여기 적힌 것만 허용됩니다. 적혀 있지 않은 사용법은 시스템을 우회한 것으로 봅니다.

| 항목 | 내용 |
|---|---|
| 상태 | v0.1 · 2026-12-10 |
| 코드 | `src/components/MenuButton/MenuButton.tsx`, `MenuButton.css` |
| 디자인 | Figma `QGLnHuDpPoDBIPbEQBfegz` · 페이지 `P2` · 컴포넌트 `Menu Button` (node `331:2742`), 아이콘 `Icon / Gallery`·`Icon / Image Plus` |
| 토큰 | Figma Variables `Atomic`(숨김) → `Semantic · 감각` → `src/tokens/tokens.css` |

시작 화면 메뉴 전용 버튼입니다. **Button과 별개의 컴포넌트**이며 Button의 규칙(높이 45/50, `glass-light` 면, Type·Size·State)을 따르지 않습니다.

---

## 1. 어디에서 가져오나

```tsx
// 권장: 패키지 진입점 — 토큰 CSS가 함께 로드됩니다
import { MenuButton } from 'gamgak-ui';

// 컴포넌트만 직접 가져올 때는 토큰 CSS를 앱 진입점에서 한 번 불러와야 합니다
import 'gamgak-ui/src/tokens/tokens.css';
import { MenuButton } from 'gamgak-ui/src/components/MenuButton';
```

값의 출처와 바꾸는 방법은 Button 계약 1장과 같습니다(Figma Variables → JSON → `npm run tokens`).

---

## 2. 속성과 허용 값

| Prop | 타입 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `label` | `string` | 비어 있지 않은 짧은 문자열 | (필수) | 보이는 이름이자 접근성 이름 |
| `icon` | `ReactNode` | `currentColor`로 그린 SVG | 없음 | 35×35로 맞춰짐 (`--size-icon-md`) |
| `href` | `string` | 이동할 주소 | 없음 | **있으면 링크(`<a>`)**, 없으면 버튼(`<button>`) |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | 세 값 | `'button'` | 버튼일 때만. 링크에는 줄 수 없음 |
| `className` | `string` | 배치용 클래스 | 없음 | 폭·위치만. 색·여백·크기 변경 금지 |
| 그 밖의 네이티브 속성 | `onClick`, `target`, `rel`, `aria-*` 등 | HTML 표준 | – | 링크면 `<a>`, 버튼이면 `<button>`에 그대로 전달 |

**받지 않는 속성 (타입에서 막힘)**: `style`, `children`, `disabled`, 네이티브 `type`, Button의 `type`·`size`·`state`·`selected`·`align`

### 링크와 버튼 중 무엇을 쓰나
- **다른 화면으로 이동** → `href`를 넘깁니다. 링크라서 새 탭 열기·주소 복사가 되고, 화면 낭독기가 "링크"로 읽습니다. 시작 화면의 두 메뉴는 모두 이 경우입니다.
- **같은 화면 안에서 동작만** (예: 패널 열기) → `href` 없이 `onClick`을 넘깁니다.

### 모습
| 상태 | 모습 |
|---|---|
| 기본 | 면 `surface.glass-dark` + 배경 흐림 `effect.blur.glass`, 테두리 `border.glass`(`border-width-default`), 모서리 `radius-pill` |
| 누르는 동안 (`:active`) | 위에 `surface.glass-light`를 한 겹 더 얹어 조금 밝게 |
| 키보드 포커스 | `border-width-selected` 두께 `border.glass` 외곽선, 같은 두께만큼 바깥으로 |

공통: 높이 80(= `--space-inset-panel` × 2 + `--type-body-line-height`), 좌우 여백 `--space-inset-panel`, 아이콘과 글자 사이 `--space-gap-tight`, 글자 `--type-body-*`·`--color-text-primary`, 아이콘 `--color-icon-primary`. 아이콘(35)은 위아래 여백 안으로 조금 들어갑니다(Figma와 같음).

**아직 없는 모습**: 선택됨, 비활성. 필요하면 Figma Variant를 먼저 추가하고 이 문서와 타입을 함께 고칩니다.

---

## 3. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 무엇을 잡나 |
|---|---|---|
| 허용 값 | `npm run typecheck` | `label` 누락, `style`·`children`·`disabled`, 링크에 `htmlType` |
| 계약 회귀 | `MenuButton.typetest.tsx` (typecheck에 포함) | 막혀야 할 사용이 통과해 버리면 실패 |
| 값 직접 입력 | `npm run lint:tokens` | 컴포넌트 안의 헥사 코드, `px` 값, `--ref-` 참조 |
| 모습 | `preview/index.html` | Figma `Menu Button`과 같은지 |

---

## 4. 정상 사용 예시

```tsx
// 시작 화면 — 화면 아래 가운데에 가로로 나란히 (간격은 부모가 gap.content로)
<nav className="start-menu" aria-label="시작 메뉴">
  <MenuButton href="/gallery" icon={<GalleryIcon />} label="돌아보기" />
  <MenuButton href="/record" icon={<ImagePlusIcon />} label="오늘의 기억 전시하기" />
</nav>
```
```css
.start-menu { display: flex; justify-content: center; gap: var(--space-gap-content); } /* ✅ 배치 */
```

---

## 5. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | ✅ 대신 |
|---|---|---|
| `<MenuButton label="돌아보기" onClick={() => navigate('/gallery')} />` | 이동인데 버튼으로 그려짐 — 새 탭·주소 복사 불가, 낭독기가 "버튼"으로 읽음 | `href="/gallery"` |
| `<Button align="Left" showIcon … />`로 시작 메뉴 만들기 | 시작 메뉴는 Menu Button 규칙(유리 면, 높이 80)을 따름 | `<MenuButton />` |
| `.x { height: 60px; }` + `className="x"` | 배치용 클래스로 크기를 덮어씀 | 크기는 바꾸지 않음. 필요하면 토큰·Variant 추가 요청 |
| `className="dim"`으로 비활성 흉내 | 클릭·포커스가 살아 있음 | 비활성 모습은 아직 없음 — Variant 추가 요청 |
| `label=""` + 아이콘만 | 접근성 이름이 없음 | 아이콘 전용 버튼은 범위 밖 |

---

## 6. 접근성 요구사항

### 키보드
- [x] 링크·버튼 모두 네이티브 요소라 Tab으로 이동하고 Enter(버튼은 Space도)로 실행됩니다.
- [ ] **사용하는 쪽 책임**: 메뉴 묶음에는 `<nav aria-label="…">` 같은 이름을 붙입니다.

### 포커스
- [x] 키보드로 이동했을 때만 `:focus-visible` 외곽선이 보입니다. 지우지 않습니다.

### 이름과 대비
- [x] 보이는 `label`이 곧 접근성 이름입니다. 아이콘은 `aria-hidden="true"`입니다.
- [x] 높이 80으로 터치 영역 권장 최소 44를 넘습니다.
- [x] 글자 대비 (면이 `glass-dark` 70%라 Button Outlined와 같은 조건): 보통 밝기 벽(200) 6.76, 흰 벽 5.23 — 모두 4.5:1 이상.
- [x] 테두리·포커스 외곽선(흰색) 대비: 흰 벽에서도 6.33.

### 긴 텍스트
- [x] 한 줄(`white-space: nowrap`), 글자 길이만큼 늘어납니다. 문구는 동사로 끝나는 짧은 문장, 공백 포함 12자 이내를 권장합니다.

---

## 7. Figma 속성 ↔ 코드 Prop 대응표

| Figma 속성 | Figma 종류 | 코드 Prop | 대응 |
|---|---|---|---|
| Label | Text | `label` | 1:1 |
| Icon | Instance Swap | `icon` | **종류가 다름** — Figma는 아이콘 컴포넌트 중 선택, 코드는 React 요소 |
| (없음) | – | `href` | **코드 전용** — 링크/버튼은 동작의 차이라 Figma에 없음 |
| (없음) | – | `htmlType`, `className`, `onClick` … | **코드 전용** |

---

## 8. 바꿀 때의 규칙
- 속성·값을 추가하거나 빼면 **Figma 컴포넌트, `MenuButton.tsx`, `MenuButton.typetest.tsx`, 이 문서**를 함께 고칩니다.
- 새 색·여백·크기가 필요하면 Figma Variables(Atomic → Semantic)에 먼저 등록합니다.
- 변경 후 `npm run check`가 통과해야 합니다.
