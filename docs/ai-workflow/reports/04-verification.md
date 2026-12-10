# 04 · 검증 — 결과 및 판단 근거

> 입력: [prompts/04-verification.md](../prompts/04-verification.md)
> 근거 파일: [evidence/](../evidence/)
> 검증일: 2026-12-10

## 근거 파일

| 파일 | 내용 | 원본 위치 |
|---|---|---|
| [preview-button-matrix.png](../evidence/preview-button-matrix.png) | Button 미리보기: Size M·L × Main·Outlined·Selected=false × Default·Pressed·Disabled, 시작 화면 메뉴·CTA | `preview/preview.png` |
| [figma-request-complete.png](../evidence/figma-request-complete.png) | Figma 시안: "신청 완료" 카드 | `Claude outputs/mcp-Figma-blob-…-j9pr21-….png` |
| [figma-scent-request-form.png](../evidence/figma-scent-request-form.png) | Figma 시안: "나의 향기 신청" 시트(배송지 입력, 비활성 CTA) | `Claude outputs/mcp-Figma-blob-…-blslnu-….png` |
| [lint-tokens-manual.txt](../evidence/lint-tokens-manual.txt) | `lint:tokens` 규칙을 수동으로 재현한 결과 | 이번 검증에서 생성 |

## 자동 검사

이 컴퓨터에 Node.js가 설치돼 있지 않아 `npm` 명령은 **실행하지 못했습니다**.

| 검사 | 명령 | 결과 | 근거 |
|---|---|---|---|
| 허용 값·계약 회귀 | `npm run typecheck` | ⚠️ 미실행 (Node 없음) | – |
| 값 직접 입력 | `npm run lint:tokens` | ✅ 수동 재현 통과: `src/components` 4개 파일, 문제 0건 | [lint-tokens-manual.txt](../evidence/lint-tokens-manual.txt) |
| 토큰 동기화 | `npm run tokens` 후 diff | ⚠️ 미실행 (Node 없음) | – |

- 수동 재현 방법: `scripts/check-hardcoded.mjs`에 있는 정규식 4개(헥사 코드, rgb/hsl, 숫자+단위, `--ref-`)와 주석 제거 방식을 그대로 PowerShell로 옮겨 실행했습니다.
- 참고로 `preview/result.css`(향 결과 화면)에서는 숫자+단위 값 9건이 나왔습니다(1210×834 프레임, 이미지 위치·크기, 시트 폭 490 등). `lint:tokens` 검사 대상 밖이고, DESIGN.md가 미리보기 페이지를 예외로 두므로 위반으로 보지 않습니다. 다만 이 화면을 제품 코드로 옮기면 위반이 됩니다.

## 눈으로 확인

| 확인 | 결과 | 근거 |
|---|---|---|
| Button 모습 매트릭스가 계약 2장과 같은지 | ✅ Main=면+테두리, Outlined=테두리만, Selected=false=면·테두리 없음, Pressed=면 진해짐, Disabled=흐림. L이 M보다 높음 | preview-button-matrix.png |
| 시작 화면 메뉴 | ⚠️ 미리보기는 메뉴를 **Button**(세로, 왼쪽 정렬)으로 그렸습니다. DESIGN.md는 시작 화면 메뉴에 **Menu Button**(가로 나란히)을 쓰라고 합니다. 미리보기가 규칙보다 먼저 만들어진 것으로 보입니다 | preview-button-matrix.png |
| Figma 시안의 패널 뒤 배경 | ⚠️ 두 시안 모두 **흰 전시장 배경** 위에 유리 패널을 둡니다. DESIGN.md의 "흰 배경 위에 유리 패널을 두지 않습니다" 규칙에 걸립니다(Main 글자 대비 3.92 < 4.5). 사진 밝기를 낮추거나 배경을 바꿔야 합니다 | figma-request-complete.png, figma-scent-request-form.png |
| 비활성 CTA | ✅ "향기 신청하기"가 흐린 비활성 모습. 인스턴스 불투명도인지 `State=Disabled`인지는 이미지로 알 수 없어 Figma에서 확인이 필요합니다 | figma-scent-request-form.png |

## 접근성 (Button 계약 6장)

코드에서 확인했습니다(`src/components/Button/`).

- [x] 네이티브 `<button>`, `state="Disabled"`면 `disabled` 속성이 붙음 (`Button.tsx:88`)
- [x] `:focus-visible` 외곽선 있음, `outline: none` 없음 (`Button.css:86-88`)
- [x] 아이콘 `aria-hidden="true"` (`Button.tsx:92`)
- [x] 문구 한 줄 `white-space: nowrap` (`Button.css:25`). 시안 문구 "향기 신청하기"(7자), 결과 화면 "이 향 저장하기"(8자) 모두 12자 이내
- [ ] Tab / Enter / Space 실제 동작 — 브라우저에서 손으로 확인하지 않음
- [ ] 패널 뒤 배경 밝기 150~200 이하 — **시안은 미충족**(위 표 참고)

## 함께 발견한 것

- `scripts/check-hardcoded.mjs:5`가 `new URL(...).pathname`으로 경로를 만듭니다. Windows에서는 `/C:/Users/...` 형태가 되어 폴더를 찾지 못할 수 있습니다. Node를 설치한 뒤 `npm run lint:tokens`가 실패하면 `fileURLToPath`로 바꾸는 것을 검토합니다. (실행해 보지 않아 추정입니다.)

## 결론

- 통과: 토큰 직접 입력 없음(수동), Button 모습 매트릭스, 포커스·비활성·아이콘 접근성 코드
- 미통과: Figma 시안의 흰 배경 위 유리 패널, 미리보기의 시작 화면 메뉴가 Menu Button이 아님
- 보류: `typecheck`, `tokens` 동기화, 키보드 실제 동작 — Node 설치 후 다시 검증

---

# 2차 검증 — `app/` 15개 화면 (Node.js v26.15.0 설치 후)

> 입력: [prompts/04-verification.md](../prompts/04-verification.md) 프롬프트 2~4
> 검증일: 2026-12-10 · 브라우저: Claude 데스크톱 앱 내장 브라우저, 뷰포트 1210×834(Figma 프레임)와 1194×834(11인치 iPad Pro Safari 가로)

## 자동 검사

| 검사 | 명령 | 결과 | 근거 |
|---|---|---|---|
| 타입·계약 회귀 (src + preview + app) | `npm run typecheck` | ✅ 통과 — 타입 테스트 5종(Button·MenuButton·EmotionChip·Input·Checkbox)의 막혀야 할 사용이 모두 막힘 | [check-and-build.txt](../evidence/check-and-build.txt) |
| 값 직접 입력 | `npm run lint:tokens` | ✅ 통과 (20개 파일) — 처음엔 스크립트가 Windows 경로 오류로 실행되지 않음 → 아래 "고친 것" 1 | 같음 |
| 앱 번들 | `npm run app:build` | ✅ 성공 | 같음 |
| 토큰 동기화 | `npm run tokens` 후 diff | ⬜ 이번에도 미실행 — 이번 작업에서 토큰을 바꾸지 않음 | – |

## 화면별 확인 (Figma 스크린샷 `evidence/figma-frames/`와 비교)

| Figma | 앱 | 결과 | 근거 |
|---|---|---|---|
| 01 시작 | `#start` | ✅ 배경·Menu Button 2개 위치·문구 일치 | [app/01_start.jpg](../evidence/app/01_start.jpg) |
| 02→03 사진 등록 | `#register` | ✅ 0.5초 뒤 사진이 걸리고 패널이 들어옴. 칩 선택 전 CTA 비활성 → 선택 후 활성. 배경은 계획대로 더 어두움 | [app/03_register-selected.jpg](../evidence/app/03_register-selected.jpg) |
| 04→05→06 향 제작 | `#make` | ✅ 해석 중 패널 → "분석 완료!" → 결과로 자동 이동 (총 약 3.5초) | [05](../evidence/app/05_make-panel.jpg), [06](../evidence/app/06_analyzed.jpg) |
| 07·08 결과 | `#result` | ✅ 패널이 아래에서 올라옴, 점 클릭으로 2장 전환, 등록에서 고른 감정이 칩에 표시 | [07](../evidence/app/07_result-1of2.jpg), [08](../evidence/app/08_result-2of2.jpg) |
| 09·10 신청 | `#request` | ✅ 패널 슬라이드, 접이식 펼침(노트 3줄), 인센스 선택, 동의 전 CTA 비활성 | [10](../evidence/app/10_request-accordion-open.jpg) |
| 동의 Overlay | `#request` 자세히 | ✅ 팝업 열림·확인 버튼에 포커스, Esc로 닫히고 "자세히"로 포커스 복귀 | [10b](../evidence/app/10b_consent-popup.jpg) |
| 11 완료 | `#request` 신청 | ✅ 신청 패널 사라지고 완료 카드, 3초 뒤 `#start`로 복귀하며 선택 감정 초기화 | [11](../evidence/app/11_complete.jpg) |
| 13 둘러보기 | `#browse` | ✅ Tab으로 아치 핫스팟에 포커스 → 이름표 "MD 숍 — 향기 신청" 표시, 액자 벽 → 사진구경 | [13](../evidence/app/13_browse-hotspot-focus.jpg) |
| 14·15 사진구경 | `#gallery` | ✅ 사진을 누르면 패널이 들어오고 벽이 어두워짐 | [15](../evidence/app/15_gallery-panel.jpg) |

### 이미지 확인
`#start`·`#register`·`#result`(2장 모두)·`#request`·`#browse`·`#gallery`에서 그려진 이미지 28개를 스크립트로 검사했습니다. 모두 파일이 읽혔고(빈 이미지 0), SVG는 모두 원래 크기(예: 점 18, 원 168/200, 조형물 440.3×240.5)대로 그려졌습니다. 완료 카드의 보내기 아이콘(40)과 팝업 닫기 아이콘(28)은 위 스크린샷으로 확인했습니다.

### 11인치 iPad Pro 크기 (1194×834)
- 무대가 0.987배로 줄어 화면 안에 다 들어옴(위아래 약 6씩 여백) — [ipad-1194_register-keyboard.jpg](../evidence/app/ipad-1194_register-keyboard.jpg)
- 감정 칩: 실제 →키 두 번으로 "차분한 → 따뜻한 → 생기있는"으로 이동하며 바로 선택, CTA 활성

## 검증하면서 고친 것

| # | 문제 | 고친 내용 |
|---|---|---|
| 1 | `npm run lint:tokens`가 `C:\C:\Users\…` 경로 오류로 실행 안 됨 (1차 검증 때 추정한 문제가 실제로 확인됨) | `scripts/check-hardcoded.mjs`: `new URL().pathname` → `fileURLToPath(...)` |
| 2 | 사진 등록 패널이 오른쪽 화면 밖으로 7 넘침 (폭을 543으로 잘못 넣음) | Figma 03 스크린샷 기준 실제 폭 476으로 수정 (`app/app.css`) |
| 3 | 창이 무대보다 좁을 때(iPad 1194) 무대가 오른쪽으로 8 밀려 잘림 | 무대 가운데 정렬을 grid → `left/top 50%` + `translate(-50%,-50%) scale()`로 변경 |
| 4 | 신청 패널의 시스템 스크롤바가 흰색으로 두껍게 보임 | `scrollbar-width: thin`, 색 `border.divider` |

## 남은 문제

- **향기 해석 슬라이드 글자 줄바꿈**: "지친 마음을 깨우는 은은한 상쾌함"이 Figma는 한 줄, 앱은 두 줄입니다(13px 글자 폭 차이). Figma 글꼴명이 `SUITE`로 되어 있어 실제 글꼴이 다를 수 있습니다. 디자이너 확인 필요.
- **핫스팟 포커스 외곽선**: 흰 벽 위 흰 외곽선이라 잘 안 보입니다. 이름표 알약은 잘 보여 위치는 알 수 있지만, 외곽선 색을 정하려면 DESIGN.md 규칙이 필요합니다.
- **확인 못 한 것**: 실제 iPad 기기(터치 드래그로 캐러셀 넘기기, 시스템 키보드가 올라올 때 신청 패널 가림), 화면 낭독기(VoiceOver)로 읽기, `prefers-reduced-motion` 켠 상태. 브라우저 내장 도구로는 확인할 수 없었습니다.
- 03 리포트의 디자이너 확인 항목("활기찬"/"생기있는", "기억으로 저장하기" → 신청)은 그대로입니다.

## 2차 결론

- 통과: 타입·계약 검사, 값 직접 입력 검사, 빌드, 15개 화면 흐름과 인터랙션, 이미지 크기, iPad 크기 맞춤, 감정 칩·팝업 키보드 동작
- 고침: 검사 스크립트 Windows 경로, 등록 패널 폭, 무대 가운데 정렬, 스크롤바
- 보류: 실제 iPad·VoiceOver·움직임 줄이기 확인, 디자이너 확인 3건

---

## 미해결 사항 (2026-12-10 정리, 1차·2차 합침)

| 항목 | 출처 | 상태 |
|---|---|---|
| 실제 iPad 기기 확인 (터치 드래그, 시스템 키보드가 패널을 가리는지) | 2차 | ⏳ 기기 필요 |
| VoiceOver로 읽기, `prefers-reduced-motion` 켠 상태 | 2차 | ⏳ 미확인 |
| 둘러보기 핫스팟 포커스 외곽선이 흰 벽에서 잘 안 보임 | 2차 | ⏳ DESIGN.md 규칙 필요 |
| `npm run tokens` 동기화 확인 | 1차·2차 | ⏳ 미실행 (토큰 변경 없음) |
| `preview/index.html` 시작 메뉴가 Menu Button이 아님 | 1차 | ⏳ 미리보기는 이번 범위 밖이라 그대로 둠 |
| Figma 시안의 흰 배경 위 유리 패널 | 1차 | ⚠️ 앱에서는 배경 밝기를 낮춰 해결. Figma 시안 자체는 그대로 |
| `check-hardcoded.mjs` Windows 경로 | 1차 | ✅ 해결 (2차에서 수정) |
| Tab / Enter / Space 실제 동작 | 1차 | ✅ 해결 (2차에서 감정 칩·팝업 키보드 확인) |

## 승인 상태

- ✅ 승인 (2026-12-10, "모두 승인" — 00·03·04 함께 — [prompts/04](../prompts/04-verification.md))
- 승인 범위: 미해결 사항(실제 iPad·VoiceOver·움직임 줄이기 확인, 디자이너 확인 등)은 남은 채로 승인. 이 승인으로 최종 검증이 끝나, 06 결정 D3에 따라 git 생성·GitHub 연결을 할 수 있는 상태가 됨 (실행은 별도 요청 시).
