# Button 계약 (Contract)

> 이 문서는 사람과 AI가 `Button`을 **같은 방식으로** 쓰기 위한 약속입니다.
> 여기 적힌 것만 허용됩니다. 적혀 있지 않은 사용법은 시스템을 우회한 것으로 봅니다.

| 항목 | 내용 |
|---|---|
| 상태 | v0.4 · 2026-12-10 (패널 70% 유지, Figma Size·State 변형 추가) |
| 코드 | `src/components/Button/Button.tsx`, `Button.css` |
| 디자인 | Figma `QGLnHuDpPoDBIPbEQBfegz` · 페이지 `P2` · 컴포넌트 `Button` (node `87:1360`) |
| 토큰 | Figma Variables `Atomic`(숨김) → `Semantic · 감각` → `src/tokens/tokens.css` |

---

## 1. 어디에서 가져오나

### 코드
```tsx
// 권장: 패키지 진입점 — 토큰 CSS가 함께 로드됩니다
import { Button } from 'gamgak-ui';

// 컴포넌트만 직접 가져올 때는 토큰 CSS를 앱 진입점에서 한 번 불러와야 합니다
import 'gamgak-ui/src/tokens/tokens.css';
import { Button } from 'gamgak-ui/src/components/Button';
```
- 토큰 CSS 없이 쓰면 모든 `var(--…)` 값이 비어서 버튼이 깨져 보입니다.
- 허용 값 목록이 필요하면 상수를 가져다 씁니다: `BUTTON_TYPES`, `BUTTON_SIZES`, `BUTTON_STATES`, `BUTTON_ALIGNS`.

### 값의 출처 (단방향)
```
Figma Variables (Atomic → Semantic · 감각)
  → tokens/figma-variables.json        (Figma에서 내보낸 원본)
  → npm run tokens                     (scripts/build-tokens.mjs)
  → src/tokens/tokens.css, tokens.ts   (자동 생성 — 직접 수정 금지)
  → Button.css                         (Semantic 토큰만 참조)
```
- 값을 바꾸려면 **Figma Variables를 바꾸고 → JSON을 다시 내보내고 → `npm run tokens`** 를 실행합니다. `tokens.css`나 `Button.css`에 값을 직접 쓰지 않습니다.

---

## 2. 속성과 허용 값

| Prop | 타입 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `type` | `ButtonType` | `'Main'` · `'Outlined'` | `'Main'` | Main: 면 + 테두리 / Outlined: 테두리만 |
| `selected` | `boolean` | `true` · `false` | `true` | `false`면 면·테두리가 사라짐 (선택 안 된 메뉴) |
| `size` | `ButtonSize` | `'M'` · `'L'` | `'M'` | 높이 M 45 / L 50 (`--size-button-m/l`) |
| `state` | `ButtonState` | `'Default'` · `'Pressed'` · `'Disabled'` | `'Default'` | 아래 "State 규칙" 참고 |
| `align` | `ButtonAlign` | `'Left'` · `'Center'` | `'Center'` | 내용 정렬. 아이콘이 있는 목록형 메뉴는 `'Left'` |
| `showIcon` | `boolean` | `true` · `false` | `false` | `icon`이 함께 있어야 아이콘이 보임 |
| `icon` | `ReactNode` | `currentColor`로 그린 SVG | 없음 | 35×35로 맞춰짐 (`--size-icon-md`) |
| `label` | `string` | 비어 있지 않은 짧은 문자열 | `'버튼'` | 버튼의 보이는 이름이자 접근성 이름 |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | 세 값 | `'button'` | HTML `<button type>` (코드 전용) |
| `className` | `string` | 레이아웃용 클래스 | 없음 | 폭·위치만. 색·여백·크기 변경 금지 |
| 그 밖의 네이티브 속성 | `onClick`, `aria-*`, `id` 등 | HTML 표준 | – | 그대로 전달됨 |

**받지 않는 속성 (타입에서 막힘)**: `style`, `children`, `disabled`, 네이티브 `type`

### State 규칙
- `Pressed`는 **실제로 누를 때 자동으로** 적용됩니다(`:active`). `state="Pressed"`는 문서·시안에서 눌린 모습을 **고정해서 보여줄 때만** 씁니다.
- `Disabled`는 `state="Disabled"`로만 만듭니다. 내부에서 HTML `disabled`가 붙어 클릭과 Tab 이동이 막힙니다.
- 선택 여부는 State가 아니라 `selected`로 표현합니다.

### 모습 매트릭스
| type / selected | Default | Pressed | Disabled |
|---|---|---|---|
| Main / true | 면 `glass-light` · 테두리 `border-glass` | 면 `glass-light-pressed` | 전체 `opacity-disabled` |
| Outlined / true | 면 없음 · 테두리 `border-glass` | 면 `glass-light` | 전체 `opacity-disabled` |
| 모든 type / false | 면·테두리 없음 | 면 `glass-light` | 전체 `opacity-disabled` |

공통: 좌우 패딩 `--space-inset-button-x`, 상하 `--space-inset-button-y`, 간격 `--space-gap-tight`, 모서리 `--radius-pill`, 테두리 두께 `--border-width-default`, 글자 `--type-body-*`, 글자색 `--color-text-primary`, 아이콘색 `--color-icon-primary`.

---

## 3. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 무엇을 잡나 |
|---|---|---|
| 허용 값 | `npm run typecheck` | 정의되지 않은 값(`type="Alternative"`, `size="S"` 등), `style`·`children`·`disabled` 사용 |
| 계약 회귀 | `Button.typetest.tsx` (typecheck에 포함) | 막혀야 할 사용이 통과해 버리면 typecheck 실패 |
| 값 직접 입력 | `npm run lint:tokens` | `src/components/` 안의 헥사 코드, rgb/hsl, `px`·`%` 숫자 값, `--ref-` 직접 참조 |
| 한 번에 | `npm run check` | 위 두 가지 |
| 토큰 동기화 | `npm run tokens` 후 git diff | Figma 값과 `tokens.css`가 어긋났는지 |
| 모습 | `preview/index.html` 열기 | Type × Selected × Size × State 조합이 Figma와 같은지 |
| 접근성 | 아래 6장 체크리스트를 손으로 확인 | 키보드, 포커스, 긴 텍스트, 이름 |

> `lint:tokens`는 `src/components/`만 검사합니다. **컴포넌트를 쓰는 쪽 CSS는 검사하지 않으므로** 5장의 반례는 코드 리뷰에서 잡아야 합니다.

---

## 4. 정상 사용 예시

```tsx
// 화면 하단 CTA — 시트 폭에 맞춤
<Button size="L" label="이 기억으로 향 만들기" className="layout-fill" onClick={createScent} />

// 시작 화면 메뉴 — 같은 컴포넌트의 선택됨 / 선택 안 됨
<Button align="Left" showIcon icon={<ImagePlusIcon />} label="오늘의 기억 전시하기"
        selected={menu === 'record'} aria-pressed={menu === 'record'} onClick={() => setMenu('record')} />
<Button align="Left" showIcon icon={<GalleryIcon />} label="기억 전시관 돌아보기"
        selected={menu === 'gallery'} aria-pressed={menu === 'gallery'} onClick={() => setMenu('gallery')} />

// 보조 동작
<Button type="Outlined" label="다시 고르기" onClick={reset} />

// 조건이 안 될 때 비활성화
<Button size="L" label="이 기억으로 향 만들기" state={canSubmit ? 'Default' : 'Disabled'} />

// 폼 제출
<form onSubmit={save}><Button htmlType="submit" label="저장" /></form>
```

`className`은 **배치만** 다룹니다:
```css
.layout-fill { width: 100%; }          /* ✅ 폭 */
.toolbar > .gk-button { margin-left: auto; } /* ✅ 위치 */
```

---

## 5. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | ✅ 대신 |
|---|---|---|
| `<Button style={{ padding: 12 }} />` | 임의 여백. (타입에서 막힘) | 토큰에 있는 Size 사용, 없으면 토큰 추가 요청 |
| `.my-btn { background: #fff; height: 40px; }` + `className="my-btn"` | className으로 색·크기를 덮어씀. lint가 못 잡음 | `type` / `size` / `selected` 조합 |
| `.x { color: var(--ref-color-white); }` | Atomic 직접 참조 — 역할이 사라짐 | Semantic 토큰 (`--color-text-primary` 등) |
| `<Button type={'Alternative' as any} />` | `as any`로 타입 우회. 런타임에 스타일 없음 | `selected={false}` (Alternative는 삭제됨) |
| `<Button className="dim" onClick={noop} />` 로 비활성 흉내 | 클릭·포커스가 살아 있어 키보드 사용자를 속임 | `state="Disabled"` |
| `state="Pressed"`로 "선택됨" 표시 | 선택과 눌림은 다른 개념 | `selected` (+ `aria-pressed`) |
| `<button className="gk-button" data-type="Main">` 직접 작성 | 컴포넌트를 거치지 않음 — 기본값·타입 검사·접근성 처리 누락 | `<Button />` |
| `label=""` + 아이콘만 | 접근성 이름이 없음 (아이콘은 `aria-hidden`) | 아이콘 전용 버튼은 이 컴포넌트 범위 밖 — 필요하면 새 컴포넌트 요청 |
| `<Button label="자세히" onClick={() => location.href='/x'} />` | 이동은 링크의 역할 — 새 탭 열기·주소 복사가 안 됨 | `<a>` 사용 (링크 컴포넌트는 아직 없음) |
| `tokens.css` 직접 수정 | 다음 `npm run tokens`에서 덮어써짐, Figma와 어긋남 | Figma Variables 수정 → 다시 내보내기 |
| Figma에서 인스턴스를 Detach하고 색 변경 | 디자인과 코드의 대응이 끊김 | Variant 선택, 없으면 컴포넌트에 추가 요청 |

---

## 6. 접근성 요구사항

### 키보드
- [x] 네이티브 `<button>`이라 **Tab으로 이동**, **Enter / Space로 실행**됩니다. 직접 키 처리를 붙이지 않습니다.
- [x] `state="Disabled"`면 Tab 순서에서 빠지고 실행되지 않습니다.
- [ ] **사용하는 쪽 책임**: 선택형 메뉴(`selected`로 상태를 바꾸는 경우)에는 `aria-pressed={selected}`를 함께 넘깁니다. 컴포넌트는 `selected`를 시각적으로만 표현하며, CTA처럼 선택 개념이 없는 버튼에 `aria-pressed`를 붙이지 않기 위해 자동으로 넣지 않습니다.
- [ ] 비활성 이유를 알려야 하면 버튼 옆에 안내 문구를 두고 `aria-describedby`로 연결합니다(비활성 버튼은 포커스를 받지 못해 툴팁을 볼 수 없음).

### 포커스
- [x] 키보드로 이동했을 때만 `:focus-visible` 외곽선이 보입니다: `--border-width-selected` 두께, `--color-border-glass` 색, 같은 두께만큼 바깥으로 띄움.
- [x] 외곽선(흰색)과 유리 패널 배경의 명암비는 최소 6.3:1입니다(배경 뒤가 흰 벽일 때 기준).
- [ ] `outline: none`으로 포커스를 지우지 않습니다.

### 긴 텍스트
- [x] `label`은 **한 줄**로 표시되고(`white-space: nowrap`), 버튼은 기본적으로 글자 길이만큼 늘어납니다.
- [ ] **알려진 문제**: 폭을 고정하거나 `layout-fill`로 좁은 부모에 맞추면 글자가 버튼 밖으로 넘칩니다. 폭 200px에 긴 문구를 넣으면 글자 폭 416px로 넘치는 것을 확인했습니다. 말줄임표나 줄바꿈 처리가 아직 없습니다.
- [ ] 그래서 **문구 규칙**: 동사로 끝나는 짧은 문장, 한글 기준 약 12자 이내를 권장합니다(현재 가장 긴 문구 "이 기억으로 향 만들기"·"이 기억의 향 신청하기" 공백 포함 12자). 잘라서 보여주는 방식은 의미가 사라지므로 쓰지 않습니다.
- [x] 높이가 고정(45/50)이지만 모든 값이 px라 브라우저 확대 200%에서는 함께 커집니다.

### 이름과 대비
- [x] 보이는 `label`이 곧 접근성 이름입니다. 아이콘은 `aria-hidden="true"`로 읽히지 않습니다.
- [x] 터치 영역 높이 45 / 50으로 권장 최소 44를 넘습니다.
- [ ] **알려진 문제 — 밝은 배경에서 글자 대비 부족** (20px 보통 굵기 기준 4.5:1 필요). 패널 뒤 배경 밝기별 **최저값**:

  패널 70% 기준 값입니다. 65%를 시도한 값은 괄호 안에 남겨 둡니다(채택하지 않음).

| 패널 뒤 배경 | Main | Main Pressed | Outlined / 선택 안 됨 | 포커스 외곽선 |
|---|---|---|---|---|
| 보통 밝기 벽 (150~200) | 4.81 ✅ (4.32) | 4.25 (3.86) | 6.76 ✅ (5.91) | 8.18 ✅ (7.15) |
| 흰 벽 포함 (150~255) | 3.92 (3.42) | 3.53 (3.13) | 5.23 ✅ (4.41) | 6.33 ✅ (5.33) |

  Main이 4.5:1을 넘는 패널 뒤 배경 밝기 상한: **217**(65%였다면 190). Main Pressed: 183.

  패널을 80%로 하면 모든 경우에 4.5:1을 넘지만, 화면이 너무 어둡다는 디자인 판단으로 **70%를 선택**했습니다(65%는 대비 미달로 채택하지 않음). 흰 벽 위에 패널을 둘 때는 Main 글자 대비가 기준에 못 미칩니다.
  전제 토큰 조합 — 하나라도 바꾸면 다시 계산합니다.
  - `--color-surface-glass-dark` = charcoal 900 **70%**
  - `--color-surface-glass-light` = gray 300 16%
  - `--color-surface-glass-light-pressed` = gray 300 22%
  - `--color-text-placeholder` = cool-gray 50 90% (흰 벽 포함 최저 3.51, 보통 벽 4.25). 입력된 글자와의 차이가 작으므로 placeholder는 '입력 예시'임이 문구로도 드러나게 씁니다.
- [x] `Disabled`(불투명도 40%)는 대비 기준에서 제외됩니다.

---

## 7. Figma 속성 ↔ 코드 Prop 대응표

| Figma 속성 | Figma 종류 | 코드 Prop | 코드 타입 | 대응 |
|---|---|---|---|---|
| Type | Variant | `type` | `'Main' \| 'Outlined'` | 1:1 |
| Selected | Variant (`true`/`false`) | `selected` | `boolean` | 1:1 (종류만 다름 ①) |
| Size | Variant | `size` | `'M' \| 'L'` | 1:1 |
| State | Variant | `state` | `'Default' \| 'Pressed' \| 'Disabled'` | **동작이 다름 ②** |
| Align | Variant | `align` | `'Left' \| 'Center'` | 1:1 |
| Show Icon | Boolean | `showIcon` | `boolean` | **조건이 다름 ③** |
| Icon | Instance Swap | `icon` | `ReactNode` | **종류가 다름 ④** |
| Label | Text | `label` | `string` | 1:1 |
| (없음) | – | `htmlType` | `'button' \| 'submit' \| 'reset'` | **코드 전용 ⑤** |
| (없음) | – | `className`, `onClick`, `aria-*` … | – | **코드 전용 ⑥** |
| 폭 Fill / Hug | 레이아웃 설정 | (없음) | – | **Figma 전용 ⑦** |

### 일대일이 아닌 이유
1. **Selected — Variant vs boolean**: Figma의 Boolean 속성은 레이어를 보이고 숨기는 것만 할 수 있고 면 색은 바꿀 수 없습니다. 그래서 Figma에서는 값이 `true`/`false`인 Variant로 만들었습니다(인스턴스 패널에서는 토글로 보임). 코드에서는 같은 의미의 `boolean`입니다.
2. **State — Pressed는 자동**: Figma는 정지된 그림이라 눌린 모습을 Variant로 골라야 합니다. 코드는 실제로 누르면 `:active`로 자동 적용되므로 `state="Pressed"`는 고정 표시용일 뿐입니다. `Disabled`는 코드에서 HTML `disabled`까지 붙여 클릭·Tab을 막습니다.
3. **Show Icon — 두 조건**: Figma는 아이콘 레이어가 항상 들어 있어 Boolean만 켜면 보입니다. 코드에는 기본 아이콘이 없으므로 `showIcon`과 `icon`이 **둘 다** 있어야 보입니다.
4. **Icon — 컴포넌트 vs ReactNode**: Figma의 Instance Swap은 아이콘 컴포넌트 중 하나를 고르고, 코드는 아무 React 요소를 받습니다. 아이콘 컴포넌트 목록이 정해지면 코드도 아이콘 이름 유니언 타입으로 좁힐 예정입니다.
5. **htmlType — 이름 충돌**: Figma의 `Type`(종류)과 HTML `<button type>`(제출 여부)이 같은 이름이라 코드에서 HTML 쪽을 `htmlType`으로 분리했습니다.
6. **네이티브 속성**: 클릭 처리, 접근성 속성, 배치용 클래스는 디자인 속성이 아니라 동작·배치이므로 Figma에 대응이 없습니다.
7. **폭 Fill / Hug**: Figma에서는 인스턴스마다 레이아웃 설정으로 고릅니다. 코드에서는 버튼이 기본 Hug이고, 넓히는 건 부모 레이아웃이나 `className`의 몫입니다. 디자인 값이 아니라 배치 결정이므로 Prop으로 만들지 않았습니다.

### Figma 현황 (이 문서 작성 시점)
- Figma에는 **Variant 12개**가 있습니다: Type(Main·Outlined) × Size(M·L) × State(Default·Pressed·Disabled). 모두 Selected=true, Align=Center 모습입니다.
- Size=L은 높이를 `size/button/l`, Pressed는 면을 `glass-light-pressed`(Main)·`glass-light`(Outlined), Disabled는 불투명도를 `opacity/disabled`에 연결했습니다.
- Selected=false와 Align=Left 변형(전체 48개 중 나머지)은 아직 만들지 않았습니다.
- 시안에서 비활성은 인스턴스 불투명도가 아니라 `State=Disabled`로 고릅니다.
- 프로토타입에서 CTA를 켜고 끄는 동작은 `State` 속성을 문자열 변수(`Prototype · 상태` 컬렉션의 `makeState`, `submitState`, 값 `Default`/`Disabled`)에 연결해 처리합니다.
- `Icon` Instance Swap은 아이콘 컴포넌트가 없어 아직 연결되지 않았습니다. 지금은 `Show Icon`만 있습니다.

---

## 8. 바꿀 때의 규칙
- 속성·값을 추가하거나 빼면 **Figma 컴포넌트, `Button.tsx`의 상수와 타입, `Button.typetest.tsx`, 이 문서**를 함께 고칩니다.
- 새 색·여백·크기가 필요하면 Figma Variables(Atomic → Semantic)에 먼저 등록합니다. 컴포넌트에 값을 직접 넣지 않습니다.
- 변경 후 `npm run check`가 통과해야 합니다.
