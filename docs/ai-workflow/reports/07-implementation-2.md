# 07 · 06 결정 구현 (app/ 검사 경고, 사진 압축) — 결과 및 판단 근거

> 입력: [prompts/07-implementation-2.md](../prompts/07-implementation-2.md)
> 결정 근거: [reports/06-decisions.md](06-decisions.md) D1, D4
> 작성일: 2026-12-10 · GitHub 연결·업로드 없음 · git 없음(06 D3)

## 결과 요약

| 결정 | 결과 | 확인 |
|---|---|---|
| D1 `app/`도 검사, 경고만 | `src/components`는 지금처럼 위반 시 실패, `app/`은 경고 77건을 보여 주고 통과 | `npm run check` 종료 코드 0 |
| D4 사진 압축 | 사진 9장을 PNG에서 JPEG(품질 85)로 바꿈. `app/assets` **13.5MB → 2.0MB**, 빌드 결과 `app/dist` **2.7MB** | 픽셀 비교 평균 차이 1.5~2.7 / 255, 7개 화면 모두 이미지 정상 |

## 바꾼 파일

| 파일 | 변경 |
|---|---|
| `scripts/check-hardcoded.mjs` | 검사 대상 2곳으로 확장. `src/components`(실패 처리), `app/`(경고만, `dist`·`assets` 폴더와 `.d.ts` 제외) |
| `app/assets/*.png` → `*.jpg` (9개) | `browse-bg`, `gallery-wall`, `make-bg`, `photo-cat`, `register-empty-frame`, `register-wall`, `request-bg-dimmed`, `result-bg`, `start-bg` |
| `app/screens/*.tsx` (7개) | 위 9개 이미지의 가져오기 경로를 `.png`에서 `.jpg`로 바꿈 |
| `app/assets.d.ts` | `*.jpg` 모듈 선언 추가 |
| `package.json` | `app:build`, `app:serve`에 `--loader:.jpg=file` 추가 |
| `../.claude/launch.json` (프로젝트 밖, 미리보기 서버 설정) | 같은 로더 추가 |
| `app/dist/` | 이전 빌드가 남긴 옛 PNG 9개(12.4MB) 삭제. 빌드 때 다시 만들어지는 결과물이라 원본이 아님 |

**백업**: 고치기 전 파일을 `backup/07-before/`에 복사해 두었습니다(06 D3, git이 없는 동안 되돌릴 길). 원본 사진 9장(12.4MB)도 여기 있습니다.

## 판단 근거

- **JPEG로 바꾼 이유**: 사진 9장은 투명한 부분이 없었습니다(4~7픽셀 간격으로 모두 확인). JPEG가 사진에 맞는 형식이라, 화질 차이는 거의 없이 크기가 87~95% 줄었습니다.
- **`make-loading.png`는 그대로**: 이 파일은 거의 전부 투명한 겹침 이미지입니다(표본 32,250점 중 32,246점이 투명). JPEG로 바꾸면 투명도가 사라지므로 PNG로 두었습니다. 그래서 지금 가장 큰 파일(1.0MB)로 남았습니다.
- **해상도는 줄이지 않음**: 사진들은 이미 화면 크기(1210폭) 근처라, 더 줄이면 iPad 고해상도 화면에서 흐려집니다.
- **품질 85**: 화질과 크기 사이의 일반적인 절충값입니다. 결과에서 평균 차이가 2/255 안팎이라 더 올릴 이유가 없었습니다.
- **검사 범위의 제외 대상**
  - `app/dist`: 빌드 결과물이라 제외했습니다.
  - `app/assets`: 이미지 파일뿐이라 제외했습니다.
  - `.d.ts`: 타입 선언 파일이라 제외했습니다.

## 검증

| 항목 | 결과 | 근거 |
|---|---|---|
| `npm run check` (타입 검사 + 토큰 검사) | ✅ 통과. `src/components` 20개 파일 문제 0건, `app/` 10개 파일 경고 77건 | [evidence/07-check-and-build.txt](../evidence/07-check-and-build.txt) |
| `npm run app:build` | ✅ 성공 | 같은 파일 |
| 압축 전후 픽셀 비교 | ✅ 평균 차이 1.47~2.67 / 255. 16을 넘게 차이 나는 점은 0.02~0.20% | [evidence/07-image-compression.txt](../evidence/07-image-compression.txt) |
| 브라우저 1210×834, 7개 화면 | ✅ 이미지 12곳 모두 정상 로드, 크기가 원본과 같음 | 미리보기 서버 재시작 후 확인 |
| 눈으로 비교 | ✅ 사진 등록·신청 화면에서 깨짐이나 얼룩 없음 | 화면 캡처 확인 (파일로는 저장하지 않음) |

`app/` 경고 77건의 내용: 숫자+단위 직접 값 76건(`px` 위치·크기), `rgb` 직접 값 1건(`app.css` 330행 그림자).

## 미해결 사항

- ⏳ `app/` 경고 77건은 그대로입니다. 줄이려면 값을 Figma 토큰으로 등록해야 합니다(03의 토큰 빈칸 목록과 같은 작업).
- ⏳ `make-loading.png`(1.0MB)는 투명도 때문에 압축하지 않았습니다. 줄이려면 WebP 같은 다른 형식이나 도구가 필요하고, 그러려면 새 도구를 내려받아야 합니다.
- ⏳ 패널 뒤 배경 밝기는 다시 재지 않았습니다. 픽셀 평균 차이가 2/255 수준이라, 04에서 잰 값(104~152)이 의미 있게 바뀌지는 않았다고 판단했습니다.
- `backup/07-before/`(12.4MB)는 최종 승인 뒤 git을 만들 때 저장소에 넣을지 정해야 합니다.

## 승인 상태

- ✅ 승인 (2026-12-10, "승인" — [prompts/07 프롬프트 2](../prompts/07-implementation-2.md))
