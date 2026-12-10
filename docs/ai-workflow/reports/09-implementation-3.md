# 09 · 08 계획 구현 (S1~S4) — 결과 및 판단 근거

> 입력: [prompts/09-implementation-3.md](../prompts/09-implementation-3.md)
> 계획: [reports/08-planning-2.md](08-planning-2.md) (승인 2026-12-10, 결정 1 "Claude가 추가", 결정 2 문구 그대로)
> 작성일: 2026-12-10 · GitHub 연결·업로드 없음 · git 없음

## 결과 요약

| 범위 | 결과 |
|---|---|
| **S1 토큰 정리** | `app/` 경고 **77 → 0건**. 디자인 값은 Figma에 변수로 등록한 뒤 `npm run tokens`로 가져왔고, 프레임 좌표는 `--app-layout-*`로 모음. 화면 결과는 **바뀌지 않음** (요소 561개 × 속성 29개 비교) |
| **S2 세로 화면** | 세로(834×1210)에서 "가로 화면으로 돌려 주세요" 안내가 뜨고, 뒤 화면은 숨겨서 키보드·낭독기가 닿지 않음. CSS만 사용 |
| **S3 감정 유지** | 고른 감정만 `sessionStorage`에 저장. `#result`를 새로고침해도 유지되고, 신청을 마치면 지워짐. 신청 입력값은 저장하지 않음 |
| **S4 포커스 외곽선** | 둘러보기 핫스팟을 두 겹 외곽선(안쪽 어두운 선 + 바깥 흰 선)으로 바꿈. 흰 벽 위 최저 대비 **1.05 → 3.43:1** |

## Figma 파일 변경 (결정 1)

`QGLnHuDpPoDBIPbEQBfegz` 파일에 **변수만 추가**했습니다. 기존 변수와 화면(노드)은 고치지 않았습니다.

| 모음 | 추가 | 설정 |
|---|---|---|
| `Atomic` | 25개 — 글자 크기 12·13·16·17·32, 줄 높이 18·21·24, 간격 4·6·8·12·14·16·18·24·36·40·44, 모서리 12, 불투명도 75, 색 `black-a25`·`sage/400-a42`·`gray/400-a46`·`sand/300-a49` | 기존 원본처럼 게시 안 함, 용도(scope) 없음 |
| `Semantic · 감각` | 28개 (아래 표) | Atomic을 참조(alias), 용도 지정, WEB 코드 이름 `var(--…)` (숫자는 iOS 이름도) |

| 새 의미 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `type/complete-title/size` | 32 | 신청 완료 카드 제목 |
| `type/popup/intro-size`, `type/popup/term-size` | 17, 16 | 동의 팝업 소개·항목 이름 |
| `type/scent/name-size`, `name-line-height`, `label-line-height` | 16, 24, 21 | 향기 해석 향료 이름 |
| `type/scent/desc-size`, `caption-size`, `caption-line-height` | 13, 12, 18 | 향료 설명·라벨 |
| `space/inset/pill-x` | 44 | "분석 완료!" 알약 |
| `space/gap/dots` | 8 | 캐러셀 점 사이 |
| `space/gap/ingredient-groups`, `ingredient-head`, `ingredient-list` | 12, 6, 8 | 향료 묶음 카드 |
| `space/inset/ingredient-group-top`·`-x`·`-bottom` | 14, 12, 16 | 향료 묶음 카드 안쪽 |
| `space/gap/popup`, `popup-items`, `popup-term` | 24, 18, 4 | 동의 팝업 |
| `space/inset/popup-y`, `popup-x` | 36, 40 | 동의 팝업 안쪽 |
| `radius/ingredient-group` | 12 | 향료 묶음 카드 |
| `opacity/scene-dim` | 75% | 패널 뒤 사진 밝기 (02 충돌 1) |
| `color/shadow/photo-inset` | 검정 25% | 등록 사진 안쪽 그림자 |
| `color/scent/group-fresh`·`-cozy`·`-calm` | 감정 색 42·46·49% | 향료 묶음 카드 배경 |

- 계획서에는 "약 15개"라고 적었지만 실제로는 의미 토큰 28개가 됐습니다. 한 값을 여러 곳에서 함께 쓰는 대신 쓰임마다 이름을 나눴기 때문입니다(예: 점 사이 8과 향료 목록 사이 8).
- **토큰 원본 값 확인(05 M8 해결)**: Figma에서 다시 내보낸 값과 기존 `tokens/figma-variables.json`의 144개를 비교했습니다. 이름·연결뿐 아니라 **실제 색·숫자 값까지 모두 같았습니다**. 새 53개는 기존 순서 뒤에 붙였고, 파일 형식(한 줄 JSON)도 그대로 유지했습니다.
- `npm run tokens` 결과: `tokens.css`에 53줄이 추가됐고, 지워지거나 바뀐 줄은 0줄입니다.

## 바꾼 파일

| 파일 | 변경 |
|---|---|
| `tokens/figma-variables.json` | 새 변수 53개 추가 (Figma에서 내보냄) |
| `src/tokens/tokens.css`, `tokens.ts` | `npm run tokens`로 자동 생성 |
| `scripts/check-hardcoded.mjs` | `app/`에서 `--app-*` 정의 줄과 50%·100% 배치 비율은 경고에서 뺌 (`src/components` 규칙은 그대로) |
| `app/app.css` | 디자인 값 → 새 토큰. 좌표·패널 크기 → `:root`의 `--app-layout-*` 70여 개. `--app-bg-brightness`, `--app-type-*` 삭제(토큰으로 대체). 핫스팟 두 겹 외곽선. 세로 화면 안내 스타일 |
| `app/main.tsx` | 감정 `sessionStorage` 읽기·쓰기(실패 시 조용히 무시), 세로 화면 안내 요소 |
| `app/data.ts` | `ORIENTATION_NOTICE` 문구 |
| `DESIGN.md` | Layout & Spacing에 "세로 화면" 규칙 한 줄 추가 |

**백업**: 고치기 전 파일은 `backup/09-before/`에 있습니다(16개 파일).

## 계획과 달라진 점

- **의미 토큰 수**: 약 15개 → 28개 (위 설명).
- **시간 값(`--app-dur-*`)은 토큰으로 올리지 않음**: Figma 프로토타입 설정값이고, 검사 대상(단위 `px`·`%` 등)도 아니라서 `--app-*`에 그대로 두었습니다.
- **그림자 오프셋 4.582는 `--app-photo-shadow-offset`로 둠**: 토큰 생성 스크립트가 소수점 둘째 자리(4.58)로 반올림해서 값이 바뀌므로, 색만 토큰으로 바꿨습니다.
- **50%·100% 예외 추가**: 가운데 맞춤·꽉 채우기 비율은 디자인 값이 아니라서 `app/` 검사에서만 뺐습니다.

## 검증

| # | 기준 | 결과 | 근거 |
|---|---|---|---|
| V1 | `npm run check` 통과 | ✅ | [evidence/09-check-and-build.txt](../evidence/09-check-and-build.txt) |
| V2 | `app/` 경고 0건 | ✅ 77 → 0 (`src/components` 20개 파일 문제 0) | 같은 파일 |
| V3 | `npm run app:build` 성공 | ✅ | 같은 파일 |
| V4 | 새 토큰 이름·연결이 Figma와 일치 | ✅ JSON을 Figma 내보내기에서 바로 만들었고, 기존 144개는 값까지 일치 | 이 문서 위 |
| V5 | 1210×834 화면이 바뀌지 않음 | ✅ 12개 상태, 요소 561 × 속성 29에서 값 차이 0. 표기만 다른 3곳(같은 색) | [evidence/09-browser-checks.txt](../evidence/09-browser-checks.txt) |
| V6 | 세로에서 안내, 가로에서 사라짐 | ✅ | [evidence/09-app/portrait-notice-834x1210.jpg](../evidence/09-app/portrait-notice-834x1210.jpg) |
| V7 | 감정 유지·완료 후 초기화·입력값 미저장 | ✅ | evidence/09-browser-checks.txt |
| V8 | 핫스팟 포커스 대비 3:1 이상 | ✅ 최저 3.43:1 (아치 3.44) | 같은 파일, [evidence/09-app/browse-hotspot-focus-1210x834.jpg](../evidence/09-app/browse-hotspot-focus-1210x834.jpg) |
| V9 | 키보드 흐름이 04와 같음 | ✅ 실제 키 입력: 팝업 Esc → "자세히"로 포커스 복귀, 감정 칩 화살표 이동 | evidence/09-browser-checks.txt |

**V5 비교 방법**: 처음에는 기준값을 저장해 두고 나중 값과 비교했는데, 전환 애니메이션 도중에 찍혀 실행할 때마다 차이 나는 요소가 달라졌습니다. 그래서 애니메이션을 끈 채 같은 화면에서 새 CSS와, 그 위에 09 이전 `app.css`를 덧씌운 상태를 번갈아 비교했습니다. 비교용으로 `app/dist`에 잠시 둔 옛 CSS 파일은 지웠습니다.

## 발견한 문제 (이번 범위 밖, 고치지 않음)

- **검사 스크립트의 `%` 규칙이 거의 동작하지 않음**: 정규식이 `…%\b`라서 `%` 뒤에 글자가 와야만 걸립니다. 그래서 `42%,`나 `50%;` 같은 값은 잡지 못합니다. `src/components`의 엄격 검사에도 해당하므로, 고치면 지금 통과하던 컴포넌트가 실패할 수 있습니다. 따로 정해야 합니다.
- **벽 핫스팟 오른쪽 외곽선이 무대 끝에서 잘림**: 핫스팟이 화면 오른쪽 끝(1210)까지 닿아서입니다. 09 이전에도 같았습니다.

## 미해결 사항

- ⏳ 위 "발견한 문제" 2건
- ⏳ 디자이너 확인 3건(03·06 D2)은 그대로입니다. 새 Figma 변수 53개도 디자이너에게 알려야 합니다(파일을 함께 쓰는 경우).
- ⏳ 실제 iPad 확인: 회전할 때 안내가 바로 바뀌는지, 시스템 키보드, VoiceOver

## 승인 상태

- ✅ 승인 (2026-12-10, "승인" — [prompts/09 프롬프트 2](../prompts/09-implementation-3.md))
