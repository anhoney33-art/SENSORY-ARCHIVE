# 감정 칩 계약 (Contract)

> 이 문서는 사람과 AI가 `EmotionChipGroup`·`EmotionChip`을 **같은 방식으로** 쓰기 위한 약속입니다.
> 여기 적힌 것만 허용됩니다. 적혀 있지 않은 사용법은 시스템을 우회한 것으로 봅니다.

| 항목 | 내용 |
|---|---|
| 상태 | v0.1 · 2026-12-10 |
| 코드 | `src/components/EmotionChip/EmotionChip.tsx`, `EmotionChip.css` |
| 디자인 | Figma `QGLnHuDpPoDBIPbEQBfegz` · 페이지 `P2` · 컴포넌트 `Chip · 감정` (node `214:1987`, Mood 4 × State 2) |
| 토큰 | Figma Variables `Atomic`(숨김) → `Semantic · 감각` → `src/tokens/tokens.css` |

사진 등록 화면에서 기억의 분위기를 **넷 중 하나** 고르는 칩입니다. 화면에서는 항상 **`EmotionChipGroup`**으로 씁니다. `EmotionChip`은 묶음이 내부에서 쓰는 부품이며, 미리보기·문서에서 모습만 보여줄 때 외에는 혼자 쓰지 않습니다.

---

## 1. 어디에서 가져오나

```tsx
import { EmotionChipGroup, EMOTION_MOODS, EMOTION_LABELS } from 'gamgak-ui';
import type { EmotionMood } from 'gamgak-ui';
```

토큰 CSS 로드와 값의 출처는 Button 계약 1장과 같습니다.

---

## 2. 속성과 허용 값

### EmotionChipGroup (화면에서 쓰는 것)
| Prop | 타입 | 허용 값 | 기본값 | 설명 |
|---|---|---|---|---|
| `value` | `EmotionMood \| null` | `'calm'`·`'warm'`·`'lively'`·`'tender'`·`null` | (필수) | 선택된 감정. 아직 안 골랐으면 `null` |
| `onChange` | `(mood) => void` | – | (필수) | 감정을 고르면 호출 |
| `aria-label` / `aria-labelledby` | `string` | – | 없음 | **둘 중 하나는 꼭** — 묶음의 이름(예: "감정의 색상") |
| `moods` | `readonly EmotionMood[]` | 위 네 값 중 일부·순서 | 네 가지 모두 | 보여줄 감정과 순서 |
| `className` | `string` | 배치용 클래스 | 없음 | 폭·위치만 |
| 그 밖의 네이티브 속성 | `id`, `aria-describedby` 등 | HTML 표준 | – | 묶음 `<div>`에 전달 |

**받지 않는 속성 (타입에서 막힘)**: `style`, `children`, `role`(`radiogroup`으로 고정), 칩별 `label`

### EmotionChip (부품)
| Prop | 타입 | 허용 값 | 기본값 |
|---|---|---|---|
| `mood` | `EmotionMood` | 네 값 | (필수) |
| `selected` | `boolean` | – | `false` |

### 감정과 글자 (고정)
| `mood` | 보이는 글자 | 점 색 토큰 | Figma Mood |
|---|---|---|---|
| `calm` | 차분한 | `--color-emotion-calm` | 차분한 |
| `warm` | 따뜻한 | `--color-emotion-warm` | 따뜻한 |
| `lively` | 생기있는 | `--color-emotion-lively` | 생기있는 |
| `tender` | 다정한 | `--color-emotion-tender` | 다정한 |

글자는 `mood`에서 정해지며 바꿀 수 없습니다. 새 감정이 필요하면 감정 색 토큰과 Figma Variant부터 추가합니다.

### 모습
| 상태 | 모습 |
|---|---|
| 선택 안 됨 | 면 `surface.input`, **테두리 없음** |
| 선택됨 | 면 `surface.input` + 안쪽 흰 선 `border.glass`(`border-width-default`). 안쪽 선이라 크기가 변하지 않음 |
| 키보드 포커스 | `border-width-selected` 두께 `border.glass` 외곽선, 바깥으로 |

공통: 높이 37(= 글줄 27 + 위아래 `--space-inset-chip-y`), 좌우 `--space-inset-chip-x`, 점과 글자 사이 `--space-gap-tight`, 모서리 `--radius-control`, 점 `--size-dot`(18) 원, 글자 `--type-label-*`·`--color-text-primary`. 칩 사이 간격 `--space-gap-tight`, 폭이 모자라면 다음 줄로 넘어갑니다.

---

## 3. 제대로 썼는지 확인하는 방법

| 확인 | 명령 / 방법 | 무엇을 잡나 |
|---|---|---|
| 허용 값 | `npm run typecheck` | 없는 감정(`'sad'`), `onChange` 누락, `style`·`children`·`role` |
| 계약 회귀 | `EmotionChip.typetest.tsx` | 막혀야 할 사용이 통과해 버리면 실패 |
| 값 직접 입력 | `npm run lint:tokens` | 헥사 코드, `px` 값, `--ref-` 참조 |
| 모습·키보드 | `preview/index.html` | 선택 테두리, 화살표 키로 이동·선택 |

---

## 4. 정상 사용 예시

```tsx
const [mood, setMood] = useState<EmotionMood | null>(null);

<h3 id="mood-title">감정의 색상</h3>
<EmotionChipGroup value={mood} onChange={setMood} aria-labelledby="mood-title" />

// 감정을 골라야 CTA가 켜짐
<Button size="L" label="이 기억으로 향 만들기" state={mood ? 'Default' : 'Disabled'} />
```

---

## 5. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | ✅ 대신 |
|---|---|---|
| `<EmotionChip>`을 직접 나열하고 `onClick`으로 선택 처리 | 묶음 이름·화살표 키·"넷 중 하나" 안내가 빠짐 | `<EmotionChipGroup />` |
| 선택 안 된 칩에도 테두리 | DESIGN.md 금지 — 선택 여부가 구분되지 않음 | `selected`에만 테두리(컴포넌트가 처리) |
| `<Button selected={…}>`로 감정 칩 만들기 | 칩은 모서리 7·라벨 글자·점이 있는 다른 컴포넌트 | `<EmotionChipGroup />` |
| 여러 개 고르기 | 이 칩은 하나만 고르는 용도 | 여러 개가 필요하면 새 컴포넌트 요청 |
| `aria-label` 없이 사용 | 낭독기가 무엇을 고르는 묶음인지 모름 | `aria-label` 또는 `aria-labelledby` |

---

## 6. 접근성 요구사항

### 키보드 (radio group 방식)
- [x] Tab으로 묶음에 들어오면 선택된 칩(없으면 첫 칩)에 포커스가 갑니다. 묶음 전체가 Tab 한 번입니다.
- [x] ←↑ / →↓ 화살표로 이전·다음 칩으로 이동하면서 **바로 선택**됩니다(끝에서 처음으로 돌아감). Home/End는 처음/끝.
- [x] Space·Enter·클릭으로도 고를 수 있습니다.

### 낭독기
- [x] 묶음은 `role="radiogroup"`, 칩은 `role="radio"` + `aria-checked`로 "감정의 색상, 넷 중 둘째, 따뜻한, 선택됨"처럼 읽힙니다.
- [x] 점은 `aria-hidden`이며, 감정은 색이 아니라 글자로 전달됩니다.

### 대비
- [x] 칩 글자: 보통 밝기 벽(200) 8.25, 흰 벽 6.64 — 기준 이상.
- [x] 선택 테두리(흰색): 흰 벽에서도 8.03.
- [x] 감정 색 점은 분위기용이라 대비 기준을 두지 않습니다(DESIGN.md).
- [ ] **알려진 한계**: 높이 37로 터치 권장 최소 44보다 작습니다. 칩 사이 간격(10)으로 잘못 누르는 것을 줄입니다. 키우려면 Figma와 함께 바꿉니다.

---

## 7. Figma 속성 ↔ 코드 Prop 대응표

| Figma 속성 | Figma 종류 | 코드 Prop | 대응 |
|---|---|---|---|
| Mood | Variant (차분한·따뜻한·생기있는·다정한) | `mood` | **이름이 다름** — 코드는 감정 색 토큰 이름(calm·warm·lively·tender) |
| State | Variant (Default·Selected) | `selected` | **종류가 다름** — 코드는 boolean |
| (없음) | – | `EmotionChipGroup`의 `value`·`onChange`·`moods` | **코드 전용** — 묶음과 선택 동작 |

Figma 프로토타입은 문자열 변수 `mood/calm` 등으로 State를 바꿉니다(`Prototype · 상태` 컬렉션).

---

## 8. 바꿀 때의 규칙
- 감정·속성을 추가하거나 빼면 **Figma 컴포넌트, 감정 색 토큰, `EmotionChip.tsx`의 상수, `EmotionChip.typetest.tsx`, 이 문서**를 함께 고칩니다.
- 새 색·크기가 필요하면 Figma Variables(Atomic → Semantic)에 먼저 등록합니다.
- 변경 후 `npm run check`가 통과해야 합니다.
