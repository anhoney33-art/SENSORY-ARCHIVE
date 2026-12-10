# 감각 디자인 시스템 — 목차

값과 속성은 여기에 적지 않습니다. 각 링크의 파일에서 읽으세요.

## 토큰
- [figma-variables.json](../../tokens/figma-variables.json) — Figma Variables에서 내보낸 토큰 원본.
- [build-tokens.mjs](../../scripts/build-tokens.mjs) — 원본을 CSS Variables와 TS 타입으로 바꾸는 스크립트 (`npm run tokens`).
- [tokens.css](../tokens/tokens.css) — 컴포넌트가 참조하는 CSS Variables (자동 생성, 직접 수정 금지).
- [tokens.ts](../tokens/tokens.ts) — Semantic 토큰 이름 타입 (자동 생성, 직접 수정 금지).
- [Figma 파일](https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz) — 토큰의 출처인 `Atomic`, `Semantic · 감각` 컬렉션이 있는 디자인 파일.

## 컴포넌트
| 컴포넌트 | 한 줄 설명 | 코드 | 계약 |
|---|---|---|---|
| Button | 유리 패널 위에서 쓰는 기본 버튼. | [Button.tsx](./Button/Button.tsx) | [Button.contract.md](./Button/Button.contract.md) |
| MenuButton | 시작 화면 메뉴 전용 버튼. 이동이면 링크로 그려짐. | [MenuButton.tsx](./MenuButton/MenuButton.tsx) | [MenuButton.contract.md](./MenuButton/MenuButton.contract.md) |
| EmotionChipGroup · EmotionChip | 기억의 분위기를 넷 중 하나 고르는 감정 칩 묶음. | [EmotionChip.tsx](./EmotionChip/EmotionChip.tsx) | [EmotionChip.contract.md](./EmotionChip/EmotionChip.contract.md) |
| Input | 이름표 + 한 줄 입력칸. | [Input.tsx](./Input/Input.tsx) | [Input.contract.md](./Input/Input.contract.md) |
| Checkbox | 상자 + 문구로 켜고 끄는 동의 칸. | [Checkbox.tsx](./Checkbox/Checkbox.tsx) | [Checkbox.contract.md](./Checkbox/Checkbox.contract.md) |

## 검사
- [check-hardcoded.mjs](../../scripts/check-hardcoded.mjs) — 컴포넌트에 값이 직접 들어갔는지 검사 (`npm run lint:tokens`).
- [Button.typetest.tsx](./Button/Button.typetest.tsx), [MenuButton.typetest.tsx](./MenuButton/MenuButton.typetest.tsx), [EmotionChip.typetest.tsx](./EmotionChip/EmotionChip.typetest.tsx), [Input.typetest.tsx](./Input/Input.typetest.tsx), [Checkbox.typetest.tsx](./Checkbox/Checkbox.typetest.tsx) — 각 계약에서 막아야 할 사용이 타입 검사에 걸리는지 확인.
- [package.json](../../package.json) — `npm run check` 등 검사 명령 정의.

## 진입점·미리보기
- [index.ts](../index.ts) — 패키지 진입점. 토큰 CSS와 컴포넌트를 함께 내보냄.
- [preview/index.html](../../preview/index.html) — 컴포넌트 조합을 눈으로 확인하는 미리보기 페이지.
- [app/index.html](../../app/index.html) — Figma P2 (최종) 15개 화면을 iPad 가로(1210×834)로 구현한 앱. 화면 전용 부품은 `app/` 안에 있음.
