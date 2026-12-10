# 입력창 계약 (Contract)

> 이 문서는 사람과 AI가 `Input`을 **같은 방식으로** 쓰기 위한 약속입니다.
> 여기 적힌 것만 허용됩니다. 적혀 있지 않은 사용법은 시스템을 우회한 것으로 봅니다.

| 항목 | 내용 |
|---|---|
| 상태 | v0.1 · 2026-12-10 |
| 코드 | `src/components/Input/Input.tsx`, `Input.css` |
| 디자인 | Figma `QGLnHuDpPoDBIPbEQBfegz` · 페이지 `P2` · 컴포넌트 `Input` (node `352:2573`) |
| 토큰 | Figma Variables `Atomic`(숨김) → `Semantic · 감각` → `src/tokens/tokens.css` |

한 줄 글자를 입력하는 칸입니다. **이름표(label) + 입력칸**이 한 묶음입니다(예: 향기 신청의 수령인·연락처·주소).

---

## 1. 어디에서 가져오나

```tsx
import { Input, INPUT_TYPES } from 'gamgak-ui';
```

토큰 CSS 로드와 값의 출처는 Button 계약 1장과 같습니다.

---

## 2. 속성과 허용 값

| Prop | 타입 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `label` | `string` | 비어 있지 않은 짧은 문자열 | (필수) | 입력칸 왼쪽 이름표이자 접근성 이름 |
| `placeholder` | `string` | "예: …" 형태 권장 | 없음 | 입력 예시. 이름표 대신 쓰지 않음 |
| `type` | `InputType` | `'text'` · `'tel'` · `'email'` | `'text'` | 모바일 키보드 종류 |
| `value` / `defaultValue` / `onChange` | – | HTML 표준 | – | 제어·비제어 모두 가능 |
| `className` | `string` | 배치용 클래스 | 없음 | 폭·위치만 |
| 그 밖의 네이티브 속성 | `name`, `required`, `autoComplete`, `inputMode`, `aria-describedby`, `id` 등 | HTML 표준 | – | 입력칸 `<input>`에 그대로 전달 |

**받지 않는 속성 (타입에서 막힘)**: `style`, `children`, `disabled`, `size`, 그 밖의 `type`(password 등)

### 모습
| 상태 | 모습 |
|---|---|
| 비어 있음 | 예시 문구 `text.placeholder` |
| 입력됨 | 글자 `text.primary` |
| 포커스 (마우스·키보드 모두) | 테두리 `border.focus` + 같은 색 바깥 선으로 총 `border-width-selected` 두께 |

공통: 입력칸 면 `surface.input`, 테두리 `border.input`(흰색 60%, `border-width-default`), 모서리 `radius-control`, 안쪽 여백 `inset.input`(15) → 높이 59, 글자 `type.label.*`. 이름표는 `type.label.*`·`text.primary`, 이름표와 입력칸 사이 `gap.tight`.

**아직 없는 모습**: 비활성, 오류. 필요하면 Figma Variant를 먼저 추가합니다.

### 폭과 이름표 칸
- `Input`은 부모 폭을 채우고, 입력칸이 남는 폭을 모두 가집니다.
- 여러 입력창의 이름표 폭을 맞추는 것은 **배치 결정**입니다. 부모가 CSS 변수 `--gk-input-label-column`을 정합니다(정하지 않으면 이름표 글자 길이만큼).

---

## 3. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 무엇을 잡나 |
|---|---|---|
| 허용 값 | `npm run typecheck` | `label` 누락, `type="password"`, `style`·`children`·`disabled` |
| 계약 회귀 | `Input.typetest.tsx` | 막혀야 할 사용이 통과해 버리면 실패 |
| 값 직접 입력 | `npm run lint:tokens` | 헥사 코드, `px` 값, `--ref-` 참조 |
| 모습 | `preview/index.html` | Figma `Input`과 같은지 |

---

## 4. 정상 사용 예시

```tsx
<div className="fields">
  <Input label="수령인" name="name" placeholder="예: 홍길동" autoComplete="name" />
  <Input label="연락처" name="phone" type="tel" placeholder="예: 010-1234-5678" autoComplete="tel" />
  <Input label="주소" name="address" placeholder="예: 서울시 OO구 OO로 12, 101호" autoComplete="street-address" />
</div>
```
```css
.fields { display: flex; flex-direction: column; gap: var(--space-gap-tight); --gk-input-label-column: 4em; } /* ✅ 배치 */
```

---

## 5. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | ✅ 대신 |
|---|---|---|
| `placeholder="수령인"`만 두고 이름표 없음 | 입력하면 무슨 칸인지 사라지고, 낭독기 이름도 불안정 | `label="수령인"` + `placeholder="예: 홍길동"` |
| `placeholder="홍길동"` | 예시 문구와 입력값의 색 차이가 작아 이미 입력된 것처럼 보임 | 문구로도 예시임을 드러냄: "예: 홍길동" |
| `<input className="gk-input__field">` 직접 작성 | 이름표 연결·기본값·타입 검사 누락 | `<Input />` |
| `.x input { border: none; }` | 입력칸 경계가 사라짐, 배치 클래스로 모습을 바꿈 | 모습은 바꾸지 않음 |
| `:focus { outline: none; box-shadow: none; }` | 포커스 링 제거 — 입력 위치를 알 수 없음 | 지우지 않음 |

---

## 6. 접근성 요구사항

### 키보드·이름
- [x] 네이티브 `<input>`이라 Tab 이동·입력이 그대로 됩니다.
- [x] `<label htmlFor>`로 이름표가 연결됩니다(`id`를 안 주면 자동 생성). 이름표를 눌러도 입력칸으로 갑니다.
- [ ] **사용하는 쪽 책임**: 형식 안내·오류 문구는 입력창 아래에 두고 `aria-describedby`로 연결합니다. 필요한 칸은 `required`를 줍니다.

### 포커스
- [x] 입력칸은 마우스로 눌러도 포커스 링이 보입니다(`:focus`). 지우지 않습니다.
- [x] 포커스 링(`border.focus`) 대비: 흰 벽에서도 5.43.

### 대비 (패널 70% 기준)
| 패널 뒤 배경 | 입력값 | 예시 문구 | 이름표 (`text.primary`) | 입력칸 테두리 vs 패널 |
|---|---|---|---|---|
| 150 | 10.02 ✅ | 8.45 ✅ | 8.56 ✅ | 4.70 ✅ |
| 보통 밝기 벽 200 | 8.25 ✅ | 7.05 ✅ | 6.76 ✅ | 3.93 ✅ |
| 흰 벽 255 | 6.64 ✅ | 5.75 ✅ | 5.23 ✅ | 3.23 ✅ |

- [x] **이름표**: 2026-12-10에 `text.secondary`(밝기 200 벽 4.27, 흰 벽 3.48로 미달)에서 **`text.primary`**로 바꿔 흰 벽에서도 4.5:1을 넘습니다. 이름표를 입력값과 구분하는 것은 색이 아니라 위치(입력칸 밖 왼쪽)입니다.
- [x] **입력칸 경계**: 테두리 `border.input`을 흰색 31% → **60%**로 올려(2026-12-10) 흰 벽에서도 패널과 3:1(입력칸 경계 권장)을 넘습니다. 면(`surface.input`)은 패널과 거의 같아 칸의 위치는 테두리가 알려 줍니다. 테두리를 다시 흐리게 하면 이 기준을 다시 확인합니다.
- [x] 높이 59로 터치 권장 최소 44를 넘습니다.

---

## 7. Figma 속성 ↔ 코드 Prop 대응표

| Figma 속성 | Figma 종류 | 코드 Prop | 대응 |
|---|---|---|---|
| Label | Text | `label` | 1:1 |
| Placeholder | Text | `placeholder` | 1:1 |
| Show Placeholder | Boolean | (없음) | **코드는 자동** — 값이 비어 있으면 보임 |
| Value | Text | `value` / `defaultValue` | 1:1 |
| Focused | Boolean | (없음) | **코드는 자동** — 포커스가 있으면 링 표시 |
| (없음) | – | `type` | **코드 전용** — 키보드 종류 |
| 이름표 폭 64 | 고정 폭 | `--gk-input-label-column` | **배치 결정** — 부모가 정함 |

화면 시안(155:3071 등)의 입력칸은 아직 `Input` 인스턴스가 아니라 프로토타입 변수에 연결된 일반 프레임입니다.

---

## 8. 바꿀 때의 규칙
- 속성·값을 추가하거나 빼면 **Figma 컴포넌트, `Input.tsx`, `Input.typetest.tsx`, 이 문서**를 함께 고칩니다.
- 새 색·여백·크기가 필요하면 Figma Variables(Atomic → Semantic)에 먼저 등록합니다.
- 변경 후 `npm run check`가 통과해야 합니다.
