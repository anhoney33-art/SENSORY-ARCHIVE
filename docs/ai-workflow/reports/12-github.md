# 12 · git 저장소 생성과 GitHub 연결 — 결과

> 입력: [prompts/12-github.md](../prompts/12-github.md) · 작성일 2026-12-10
> 06 결정 D3("git은 최종 승인 뒤")에 따라 00~11 승인 뒤 진행

## 1. 처음 받은 저장소에 올리지 않은 이유

`anhoney33-art/ai-analysis-assistant-web`은 비어 있지 않았습니다(임시 폴더에 내려받아 확인 뒤 삭제).

- 다른 프로젝트 "AI 분석 어시스턴트 웹"이 커밋 3개(2026-12-01)로 들어 있음
- `.github/workflows/deploy.yml`: main에 올리면 GitHub Pages로 **자동 배포**

올리면 기존 프로젝트와 섞이거나 덮이고, "운영 배포는 하지 마" 지시와도 부딪혀서 멈추고 물었습니다. 사용자가 **새 빈 저장소**를 골랐습니다(prompts 3). 그 저장소에는 아무것도 하지 않았습니다.

## 2. 로컬 git 저장소

| 항목 | 내용 |
|---|---|
| Git | 사용자가 설치 (`winget install Git.Git --source winget`), 2.56.1 |
| 저장소 | 프로젝트 폴더에서 `git init -b main` |
| `.gitignore` | `node_modules/`, `app/dist/`, `preview/*.bundle.*`, **`backup/`(사용자 지시)**, `Claude outputs/`(임시 스크린샷, 필요한 것은 evidence에 있음), `.env*`, 편집기·OS 파일 |
| `.gitattributes` | 줄바꿈 LF로 통일, png·jpg는 바이너리 |
| 올리기 전 검사 | 비밀키·토큰 패턴, 이메일, Windows 계정 경로, 가린 Figma 파일 이름(02) — 올라갈 파일에서 0건 (React 번들 안의 이름뿐이고 번들은 제외됨) |
| 첫 커밋 | `399aec2` — 파일 167개, 약 10MB. 작성자는 이 컴퓨터의 git 전역 설정 |

## 3. GitHub 연결

| 항목 | 내용 |
|---|---|
| 원격 | `origin` → `https://github.com/anhoney33-art/SENSORY-ARCHIVE.git` (빈 저장소 확인) |
| 올리기 | `git push -u origin main` — 사용자 터미널에서 실행. 브라우저 로그인 필요 |
| 상태 | ✅ 완료 — `main` → `origin/main`, 원격 `HEAD` = `399aec2` (`git ls-remote`로 확인) |

**진행 경과**: 첫 실행은 브라우저 인증 응답을 받지 못한 채 멈춰 중단했고, 같은 명령을 다시 실행했습니다. 사용자가 "창이 안 보여"라고 한 시점에 두 번째 실행이 이미 인증을 받아 업로드를 마친 상태였습니다(객체 189개, 9.4MB). 대비책으로 이 저장소에만 넣었던 코드 입력식 로그인 설정(`credential.gitHubAuthModes`, `credential.guiPrompt`)은 쓰지 않아 바로 지웠습니다.

로그인은 사용자가 직접 합니다. 비밀번호·토큰은 이 기록과 저장소 어디에도 저장하지 않았습니다.

## 미해결 사항

- ✅ 업로드 완료 (2026-12-10). 이 12 기록은 두 번째 커밋으로 이어서 올림
- ⏳ 저장소 공개 범위 — **사용자가 비공개로 바꾸기로 함**(2026-12-10, 직접 변경). 바뀐 뒤 로그인 없는 조회가 막히는지 확인 예정. 기존 메모: 로그인 없이 주소 조회가 되어 **공개(Public)** 저장소로 보임. 공개라면 `docs/ai-workflow/`의 Figma 파일 키와 작업 기록이 누구에게나 보입니다. 비공개로 바꾸려면 GitHub 저장소 Settings → General → Danger Zone → Change visibility.
- 이후 변경은 `git add` → `git commit` → `git push`로 이어서 기록

## 승인 상태

- ⬜ 대기
