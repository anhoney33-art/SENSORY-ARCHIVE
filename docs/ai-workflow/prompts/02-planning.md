# 02-planning · 계획 (구현 전 보고) — 입력 프롬프트 원문

> 실제로 입력한 문장을 **그대로** 붙여 넣습니다. 요약·수정하지 않습니다.

| 항목 | 내용 |
|---|---|
| 일시 | 2026-12-10 |
| 도구 / 모델 | Claude Code (데스크톱 앱) · Claude Opus 5.5 |
| 함께 첨부한 파일·링크 | Figma 링크 15개 (아래 원문) |

> **가림 표시 (2026-12-10)**: 아래 링크의 Figma 파일 이름 부분이 사람 이름으로 보여, 사용자 요청("가려 줘")에 따라 `[파일이름-가림]`으로 바꿨습니다. 파일 키(`QGLnHuDpPoDBIPbEQBfegz`), `node-id` 등 나머지 글자는 원문 그대로입니다. 열어야 하면 파일 이름 부분을 빼고 `https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz?node-id=…` 형태로 엽니다.

## 프롬프트 1

```text
https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=155-2801&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=176-3455&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=155-2818&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=155-2851&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=184-1824&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=155-2860&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=186-1836&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=310-2472&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=155-3071&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=192-1866&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=199-1902&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=221-2428&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=176-3370&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=176-3643&t=2s2rR2Dcy5qt8gYy-11

https://www.figma.com/design/QGLnHuDpPoDBIPbEQBfegz/[파일이름-가림]?node-id=216-1971&t=2s2rR2Dcy5qt8gYy-11

이 페이지를 웹으로 구현할 거야. 인터랙션까지 구현하고 싶어. 이건 아이패드 11인치 pro 기준으로 만들고 싶어.
```
