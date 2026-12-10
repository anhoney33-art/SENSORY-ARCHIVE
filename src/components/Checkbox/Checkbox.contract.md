# 체크박스 계약 (Contract)

> 이 문서는 사람과 AI가 `Checkbox`를 **같은 방식으로** 쓰기 위한 약속입니다.
> 여기 적힌 것만 허용됩니다. 적혀 있지 않은 사용법은 시스템을 우회한 것으로 봅니다.

| 항목 | 내용 |
|---|---|
| 상태 | v0.1 · 2026-12-10 |
| 코드 | `src/components/Checkbox/Checkbox.tsx`, `Checkbox.css` |
| 디자인 | Figma `QGLnHuDpPoDBIPbEQBfegz` · 페이지 `P2` · 컴포넌트 `Checkbox · 동의` (node `210:1959`, State Checked/Unchecked) |
| 토큰 | Figma Variables `Atomic`(숨김) → `Semantic · 감각` → `src/tokens/tokens.css` |

동의처럼 **켜고 끄는 한 가지**를 고르는 칸입니다. **상자 + 문구**가 한 묶음이며, 문구 뒤에 "자세히" 같은 링크를 붙일 수 있습니다.

---

## 1. 어디에서 가져오나

```tsx
import { Checkbox } from 'gamgak-ui';
```

토큰 CSS 로드와 값의 출처는 Button 계약 1장과 같습니다.

---

## 2. 속성과 허용 값

| Prop | 타입 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `checked` | `boolean` | – | (필수) | 체크 여부. 항상 제어 방식 |
| `onChange` | `(checked: boolean) => void` | – | (필수) | 바뀐 값을 받음 |
| `label` | `string` | 비어 있지 않은 문장 | (필수) | 상자 옆 문구이자 접근성 이름 |
| `after` | `ReactNode` | 링크·버튼 하나 | 없음 | 문구 뒤에 붙는 "자세히" 등. 체크 영역 **밖**이라 눌러도 체크가 바뀌지 않음 |
| `className` | `string` | 배치용 클래스 | 없음 | 폭·위치만 |
| 그 밖의 네이티브 속성 | `name`, `required`, `aria-describedby`, `id` 등 | HTML 표준 | – | 숨겨진 `<input type="checkbox">`에 전달 |

**받지 않는 속성 (타입에서 막힘)**: `style`, `children`, `disabled`, `type`, `defaultChecked`

### 모습
| 상태 | 모습 |
|---|---|
| 꺼짐 | 상자: 면 `surface.glass-light`, 테두리 `border.glass`, 모서리 `radius-control` |
| 켜짐 | 같은 상자 + 체크 표시(`icon.primary`) |
| 키보드 포커스 | 상자에 `border-width-selected` 두께 `border.glass` 외곽선 |

공통: 상자 27 = `--type-label-line-height`, 체크 17 = 상자 − `--space-gap-tight`, 상자·문구·링크 사이 `--space-gap-tight`, 글자 `--type-label-*`·`--color-text-secondary`.

**아직 없는 모습**: 비활성, 오류. 필요하면 Figma Variant를 먼저 추가합니다.

---

## 3. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 무엇을 잡나 |
|---|---|---|
| 허용 값 | `npm run typecheck` | `label`·`checked` 누락, `style`·`children`·`disabled`·`type` |
| 계약 회귀 | `Checkbox.typetest.tsx` | 막혀야 할 사용이 통과해 버리면 실패 |
| 값 직접 입력 | `npm run lint:tokens` | 헥사 코드, `px` 값, `--ref-` 참조 |
| 모습 | `app/` 향기 신청 화면 | Figma `Checkbox · 동의`와 같은지 |

---

## 4. 정상 사용 예시

```tsx
const [agree, setAgree] = useState(false);

<Checkbox
  checked={agree}
  onChange={setAgree}
  label="[필수] 감각 기록을 향 조향에 활용하는 데 동의합니다."
  after={<button type="button" className="text-link" onClick={openDetail}>자세히</button>}
/>
<Button size="L" label="향기 신청하기" state={agree ? 'Default' : 'Disabled'} className="layout-fill" />
```

---

## 5. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | ✅ 대신 |
|---|---|---|
| `<div onClick>`에 체크 그림을 그려 체크박스 흉내 | 키보드·낭독기로 켤 수 없음 | `<Checkbox />` |
| "자세히"를 `label` 문자열 안에 넣기 | 링크를 눌러도 체크가 바뀜, 링크로 동작하지 않음 | `after`로 분리 |
| `<Button selected>`로 동의 토글 | 체크박스는 상태 칸이지 실행 버튼이 아님 | `<Checkbox />` |
| 여러 개를 묶어 하나만 고르게 | 하나만 고르는 것은 radio 역할 | 감정 칩처럼 radio group 컴포넌트 요청 |

---

## 6. 접근성 요구사항

### 키보드·이름
- [x] 네이티브 `<input type="checkbox">`라 Tab 이동, Space로 켜고 끄기가 됩니다.
- [x] 상자와 문구가 `<label>`로 묶여 문구를 눌러도 체크됩니다. 낭독기는 "[필수] … 동의합니다, 체크 상자, 선택 안 됨"으로 읽습니다.
- [ ] **사용하는 쪽 책임**: 필수 동의면 `required` 또는 CTA 비활성으로 이유를 알 수 있게 합니다.

### 대비
- [x] 상자 테두리(흰색): 흰 벽 위 패널에서도 6.33.
- [ ] **알려진 문제**: 문구가 `text.secondary`라 Input 이름표와 같은 대비 한계(밝기 200 이상 배경에서 4.27 이하)를 가집니다. Input 계약 6장 "알려진 문제 1"과 함께 결정합니다.
- [ ] **알려진 한계**: 상자 27로 터치 권장 44보다 작지만, 문구까지 눌리는 영역이라 실제 누르는 폭은 넓습니다.

---

## 7. Figma 속성 ↔ 코드 Prop 대응표

| Figma 속성 | Figma 종류 | 코드 Prop | 대응 |
|---|---|---|---|
| State | Variant (Checked·Unchecked) | `checked` | **종류가 다름** — 코드는 boolean |
| (없음) | – | `label`, `after`, `onChange` | **코드 전용** — Figma 컴포넌트는 상자만, 문구는 화면 프레임의 텍스트 |

Figma 프로토타입은 `consentState` 변수로 State를 바꿉니다.

---

## 8. 바꿀 때의 규칙
- 속성·값을 추가하거나 빼면 **Figma 컴포넌트, `Checkbox.tsx`, `Checkbox.typetest.tsx`, 이 문서**를 함께 고칩니다.
- 새 색·크기가 필요하면 Figma Variables(Atomic → Semantic)에 먼저 등록합니다.
- 변경 후 `npm run check`가 통과해야 합니다.
