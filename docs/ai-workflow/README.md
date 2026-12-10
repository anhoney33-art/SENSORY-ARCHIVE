# AI 작업 흐름 기록

감각 디자인 시스템(`gamgak-ui`)으로 Figma P2 화면을 웹앱으로 만든 과정을 단계별로 남깁니다.
각 단계는 **프롬프트(입력) → 리포트(결과·근거·미해결 사항·승인 상태) → 승인** 순서로 진행합니다.

- 작업 공간: 이 저장소 폴더(`gamgak-ui/`) — 대상 Figma 파일 `QGLnHuDpPoDBIPbEQBfegz` 페이지 P2, 기준 11인치 iPad Pro 가로 1210×834
- 마지막 갱신: 2026-12-10

## 폴더 구조

```
docs/ai-workflow/
├─ README.md        파일 링크 · 진행 상태 · 다음 단계 · 검증 기준 (이 문서)
├─ prompts/         단계별 실제 입력 프롬프트 원문 (00~12)
├─ reports/         단계별 결과 · 근거 · 미해결 사항 · 승인 상태 (prompts와 같은 번호)
└─ evidence/        검증 스크린샷 및 테스트 근거
```

## 진행 상태

| # | 단계 | 프롬프트 | 리포트 | 승인 | 승인일 | 비고 |
|---|---|---|---|---|---|---|
| 00 | 작업 공간 준비 | [prompts/00](prompts/00-setup.md) | [reports/00](reports/00-setup.md) | ✅ 승인 | 2026-12-10 | 기록 규칙 정리, 01~04 리포트에 미해결·승인 절 추가 |
| 01 | 조사 (규칙·토큰·계약 읽기) | [prompts/01](prompts/01-research.md) | [reports/01](reports/01-research.md) | ✅ 승인 | 2026-12-10 | 대상 15개 프레임, 인터랙션 포함, iPad 11" Pro 가로만 |
| 02 | 계획 (구현 전 보고) | [prompts/02](prompts/02-planning.md) | [reports/02](reports/02-planning.md) | ✅ 승인 | 2026-12-10 | 제안대로 승인 ("Approve as proposed") |
| 03 | 구현 | [prompts/03](prompts/03-implementation.md) | [reports/03](reports/03-implementation.md) | ✅ 승인 | 2026-12-10 | 코드 작성 완료(2026-12-10): `app/` 15개 화면, 공용 컴포넌트 4종. 04 검증에서 4건 수정 |
| 04 | 검증 | [prompts/04](prompts/04-verification.md) | [reports/04](reports/04-verification.md) | ✅ 승인 | 2026-12-10 | 2차 검증(2026-12-10): check·build 통과, 15개 화면 흐름 확인. 실제 iPad·VoiceOver 미확인, 디자이너 확인 3건 |
| 05 | 재조사 (Figma + 현재 프로젝트) | [prompts/05](prompts/05-research.md) | [reports/05](reports/05-research.md) | ✅ 승인 | 2026-12-10 | 2026-12-10, 문서만. 사실 12 · 추정 6 · 누락 8 · 위험 8. 결정 필요 4건 |
| 06 | 결정 (05 미해결 4건) | [prompts/06](prompts/06-decisions.md) | [reports/06](reports/06-decisions.md) | ✅ 승인 | 2026-12-10 | 2026-12-10, 문서만. app/ 검사는 경고만 · SUIT 유지(디자이너 문의) · git은 최종 승인 뒤 · 사진 압축만 범위 |
| 07 | 구현 2 (06 결정 D1·D4) | [prompts/07](prompts/07-implementation-2.md) | [reports/07](reports/07-implementation-2.md) | ✅ 승인 | 2026-12-10 | 2026-12-10: app/ 검사 경고(77건), 사진 9장 JPEG 압축 13.5MB→2.0MB. check·build 통과. 백업은 `backup/07-before/` |
| 08 | 계획 2 (남은 문제 구현 계획) | [prompts/08](prompts/08-planning-2.md) | [reports/08](reports/08-planning-2.md) | ✅ 승인 | 2026-12-10 | 2026-12-10, 문서만. 범위 S1~S4(토큰 정리·세로 안내·감정 유지·포커스선), 스택·라우팅·CSS 유지. 결정 필요 2건 |
| 09 | 구현 3 (08 계획 S1~S4) | [prompts/09](prompts/09-implementation-3.md) | [reports/09](reports/09-implementation-3.md) | ✅ 승인 | 2026-12-10 | 2026-12-10: Figma 변수 53개 추가, app/ 경고 77→0, 화면 변화 0, 세로 안내·감정 유지·포커스선. V1~V9 통과. 백업 `backup/09-before/` |
| 10 | 구현 점검·실행·기본 테스트 | [prompts/10](prompts/10-build-and-test.md) | [reports/10](reports/10-build-and-test.md) | ✅ 승인 | 2026-12-10 | 2026-12-10: 승인 범위는 이미 구현됨, 코드 변경 없음. check·build 통과, 기본 테스트 29/29, 콘솔 오류 0. 실행 주소 http://localhost:5173 |
| 11 | 결정 2건 · % 규칙 수정 · GitHub 안내 | [prompts/11](prompts/11-decisions-and-lint.md) | [reports/11](reports/11-decisions-and-lint.md) | ⬜ 대기 | | 2026-12-10: 활기찬·생기있는 둘 다 사용, 기억으로 저장하기 → 신청(둘 다 이미 구현). 검사 규칙 수정, check·build 통과. 백업 `backup/11-before/` |
| 12 | git 생성 · GitHub 연결 | [prompts/12](prompts/12-github.md) | [reports/12](reports/12-github.md) | ⬜ 대기 | | 2026-12-10: https://github.com/anhoney33-art/SENSORY-ARCHIVE 에 첫 커밋 `399aec2` 업로드. `backup/` 제외. 공개 범위 확인 필요 |

승인 표기: ⬜ 대기 · ✅ 승인 · 🔁 수정 후 재요청 · ❌ 반려

## 다음 단계

1. ~~**03·04 승인 받기**~~ — ✅ 2026-12-10 00~07 승인 완료.
   - ~~**09 승인 받기**~~ — ✅ 2026-12-10 승인. 08 계획대로 구현했습니다 ([reports/09](reports/09-implementation-3.md)). 남은 것: 검사 스크립트 `%` 규칙 결함, 디자이너 확인 3건과 새 Figma 변수 공유, 실제 iPad 확인.
   - 06에서 정한 구현 2건(`app/` 검사 경고, 사진 압축)은 07에서 끝냈습니다 ([reports/07](reports/07-implementation-2.md)).
2. **디자이너 확인 3건** ([reports/03 미해결 사항](reports/03-implementation.md#미해결-사항-2026-12-10-정리))
   - 사진구경 "활기찬" vs 감정 칩 "생기있는"
   - "기억으로 저장하기" 버튼이 신청 화면으로 이동
   - 향기 해석 슬라이드 글꼴(`SUITE`)과 줄바꿈
3. **토큰 빈칸 등록** — 배경 밝기 0.75 등 [reports/03 토큰 빈칸](reports/03-implementation.md#토큰-빈칸-figma에-값은-있는데-토큰이-없는-것) 값을 Figma Variables에 올린 뒤 `npm run tokens`.
4. **남은 검증** — 실제 iPad 기기, VoiceOver, 움직임 줄이기 ([reports/04 미해결 사항](reports/04-verification.md#미해결-사항-2026-12-10-정리-1차2차-합침)).
5. **최종 검증 승인 후에만** git 저장소 생성과 GitHub 연결·업로드 (06 결정 D3).

## 검증 기준

04 단계는 아래를 모두 만족해야 승인 요청합니다. 각 항목의 근거는 `evidence/`의 파일로 남깁니다.

| 영역 | 기준 | 확인 방법 | 현재 |
|---|---|---|---|
| 타입·계약 | 허용 값만 쓰고, 계약에서 막은 사용이 막힘 | `npm run typecheck` (타입 테스트 포함) | ✅ |
| 토큰 | 컴포넌트에 헥사·rgb·숫자+단위·`--ref-` 직접 값 없음 | `npm run lint:tokens` | ✅ |
| 토큰 동기화 | `tokens.css`·`tokens.ts`가 Figma JSON과 같음 | `npm run tokens` 후 diff 없음 | ⬜ 미실행 |
| 빌드 | 앱 번들 성공 | `npm run app:build` | ✅ |
| 화면 일치 | 15개 프레임과 배치·문구·이미지가 같음 (계획에서 정한 차이 제외) | Figma 스크린샷(`evidence/figma-frames/`)과 앱 스크린샷(`evidence/app/`) 비교 | ✅ (글꼴 줄바꿈 1건 확인 필요) |
| 인터랙션 | Figma 프로토타입 흐름·시간대로 이동, CTA 조건(감정 선택·동의) 동작 | 브라우저에서 처음부터 끝까지 진행 | ✅ |
| 이미지 | 모든 이미지가 읽히고 SVG가 원래 크기로 그려짐 | 화면별 스크립트 검사 | ✅ |
| 기준 기기 | 1194×834(iPad 11" Pro)에서 화면이 잘리지 않음 | 뷰포트 변경 확인 / 실제 기기 | ✅ 뷰포트 · ⬜ 실제 기기 |
| 접근성 | 키보드로 모든 조작 가능, 포커스 보임, 팝업 Esc·포커스 복귀, 패널 뒤 배경 밝기 150~200 이하 | 키보드 조작, 밝기 측정, VoiceOver | ✅ 키보드·밝기 · ⬜ VoiceOver·움직임 줄이기 |
| 기록 | 프롬프트 원문 저장, 리포트에 근거·미해결·승인 상태, 비밀키·개인정보 없음 | 이 폴더 검토 | ✅ 비밀키 없음, 프롬프트 속 Figma 파일 이름 가림 ([reports/00](reports/00-setup.md)) |

## 작업 규칙

1. UI를 만들기 전에 `DESIGN.md`, `src/components/index.md`, 필요한 `*.contract.md`를 읽는다. (CLAUDE.md)
2. 구현 전에 멈추고 보고한다: 핵심 행동 / 적용할 규칙 / 규칙에 없어 임의로 정할 것 / 규칙과 요구사항의 충돌. (CLAUDE.md)
3. 사람이 확인하기 전에는 코드를 쓰지 않는다. → 이 확인이 위 표의 **승인**입니다. (CLAUDE.md)
4. **조사·결정 단계(01·02 같은 단계)에서는 문서만 기록하고 구현 코드는 수정하지 않는다.**
5. **GitHub 연결과 업로드는 최종 검증(04) 승인 전에는 하지 않는다.**

## 기록 원칙

- `prompts/`에는 **실제로 입력한 문장을 그대로** 붙여 넣습니다. 요약하거나 다듬지 않습니다.
- `reports/`에는 결과, **왜 그렇게 판단했는지**, 미해결 사항, 승인 상태를 같은 번호로 적고 근거 파일(코드·토큰·계약)을 링크합니다.
- 검증 결과는 `evidence/`의 파일로 뒷받침합니다. 리포트에서 파일 이름으로 가리킵니다.
- **기존 기록은 지우거나 고쳐 쓰지 않습니다.** 상태가 바뀌면 새 절이나 줄을 덧붙이고 바뀐 이유를 남깁니다(예: 패널 불투명도 65% 시도 → 70% 복귀).
- **비밀키·토큰·비밀번호·이메일·전화번호 등 개인정보는 저장하지 않습니다.** 화면 예시 값은 Figma 시안의 placeholder("예: 홍길동")만 씁니다.

## 근거 파일 (evidence/)

| 파일 | 내용 | 단계 |
|---|---|---|
| [figma-frames/](evidence/figma-frames/) | Figma 15개 프레임 스크린샷 (01~15) | 02 |
| [app/](evidence/app/) | 구현한 앱 화면 스크린샷 12장 | 04 (2차) |
| [check-and-build.txt](evidence/check-and-build.txt) | `npm run check`, `npm run app:build` 출력 | 04 (2차) |
| [07-check-and-build.txt](evidence/07-check-and-build.txt) | 07 이후 `npm run check`, `npm run app:build` 출력 (app/ 경고 77건 포함) | 07 |
| [07-image-compression.txt](evidence/07-image-compression.txt) | 사진 9장 압축 전후 크기와 픽셀 차이 | 07 |
| [09-check-and-build.txt](evidence/09-check-and-build.txt) | 09 이후 `npm run check`, `npm run app:build` (app/ 경고 0건) | 09 |
| [09-browser-checks.txt](evidence/09-browser-checks.txt) | V5~V9 브라우저 검증 기록 | 09 |
| [09-app/](evidence/09-app/) | 핫스팟 포커스선, 세로 화면 안내 스크린샷 | 09 |
| [10-check-and-build.txt](evidence/10-check-and-build.txt) | 10 `npm run check`, `npm run app:build` | 10 |
| [11-check-and-build.txt](evidence/11-check-and-build.txt) | 11 검사 규칙 수정 후 check·build, 규칙 자체 시험 | 11 |
| [lint-tokens-manual.txt](evidence/lint-tokens-manual.txt) | Node 없이 수동 재현한 토큰 검사 | 04 (1차) |
| [preview-button-matrix.png](evidence/preview-button-matrix.png) | Button 미리보기 매트릭스 | 04 (1차) |
| [figma-request-complete.png](evidence/figma-request-complete.png), [figma-scent-request-form.png](evidence/figma-scent-request-form.png) | 1차 검증 때 본 Figma 시안 2장 | 04 (1차) |
