---
version: alpha
name: 감각
description: Figma Variables 'Semantic · 감각' 컬렉션의 토큰. 원본은 tokens/figma-variables.json.
colors:
  text:
    primary: "rgb(231 233 244)"
    secondary: "rgb(231 233 244 / 0.7)"
    placeholder: "rgb(231 233 244 / 0.9)"
  icon:
    primary: "rgb(231 233 244)"
  surface:
    glass-dark: "rgb(23 28 32 / 0.7)"
    glass-light: "rgb(217 217 217 / 0.16)"
    glass-light-pressed: "rgb(217 217 217 / 0.22)"
    glass-light-strong: "rgb(217 217 217 / 0.56)"
    glass-section: "rgb(23 28 32 / 0.45)"
    input: "rgb(0 0 0 / 0.16)"
    chip: "rgb(0 0 0 / 0.29)"
    chip-selected: "rgb(0 0 0 / 0.44)"
    badge: "rgb(255 255 255 / 0.12)"
    grabber: "rgb(217 217 217 / 0.76)"
    keyboard: "rgb(28 28 31 / 0.92)"
  border:
    glass: "rgb(255 255 255)"
    input: "rgb(255 255 255 / 0.6)"
    focus: "rgb(255 255 255 / 0.9)"
    badge: "rgb(255 255 255 / 0.25)"
    divider: "rgb(255 255 255 / 0.15)"
    keyboard: "rgb(255 255 255 / 0.08)"
  overlay:
    dim: "rgb(0 0 0 / 0.4)"
  emotion:
    calm: "rgb(158 174 146)"
    warm: "rgb(209 199 193)"
    lively: "rgb(225 199 198)"
    tender: "rgb(199 201 204)"
  scent:
    sculpture: "rgb(23 27 36)"
    outline-warm: "rgb(232 211 189 / 0.65)"
    outline-neutral: "rgb(199 201 204 / 0.65)"
    outline-fresh: "rgb(232 240 207 / 0.65)"
    guide: "rgb(223 222 232 / 0.8)"
    note-fresh: "rgb(210 227 184)"
    note-cozy: "rgb(240 216 222)"
    note-calm: "rgb(226 209 191)"
    ingredient: "rgb(230 229 238)"
typography:
  display:
    fontFamily: SUIT
    fontSize: 30px
    fontWeight: 700
    lineHeight: 45px
    letterSpacing: -0.15px
  title:
    fontFamily: SUIT
    fontSize: 24px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.15px
  body:
    fontFamily: SUIT
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.15px
  label:
    fontFamily: SUIT
    fontSize: 18px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: -0.15px
spacing:
  inset:
    panel: 25px
    input: 15px
    chip-x: 10px
    chip-y: 5px
    button-x: 30px
    button-y: 0px
  gap:
    tight: 10px
    title: 5px
    content: 20px
    section: 25px
  margin:
    screen-x: 60px
    screen-top: 50px
rounded:
  control: 7px
  panel: 30px
  pill: 100px
  popup: 30px
components:
  button:
    backgroundColor: "{colors.surface.glass-light}"
    textColor: "{colors.text.primary}"
    borderColor: "{colors.border.glass}"
    borderWidth: 1px          # border/width/default
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: 45px              # size/button/m
  button-l:
    height: 50px              # size/button/l
  button-pressed:
    backgroundColor: "{colors.surface.glass-light-pressed}"
  button-disabled:
    opacity: 40%              # opacity/disabled
  button-icon:
    textColor: "{colors.icon.primary}"
    size: 35px                # size/icon/md
  button-focus:
    borderColor: "{colors.border.glass}"
    borderWidth: 2px          # border/width/selected
  menu-button:                # 시작 화면 전용, Button과 별개
    backgroundColor: "{colors.surface.glass-dark}"
    textColor: "{colors.text.primary}"
    borderColor: "{colors.border.glass}"
    borderWidth: 1px          # border/width/default
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 {spacing.inset.panel}"
    height: 80px              # inset.panel × 2 + body line-height
    gap: "{spacing.gap.tight}"
    backdropBlur: 20px        # effect/blur/glass
  glass-panel:
    backgroundColor: "{colors.surface.glass-dark}"
    rounded: "{rounded.panel}"
    padding: "{spacing.inset.panel}"
    backdropBlur: 20px        # effect/blur/glass
  input:
    backgroundColor: "{colors.surface.input}"
    textColor: "{colors.text.primary}"
    placeholderColor: "{colors.text.placeholder}"
    borderColor: "{colors.border.input}"
    borderWidth: 1px          # border/width/default
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "{spacing.inset.input}"   # 높이 59
  input-label:
    textColor: "{colors.text.primary}"
    typography: "{typography.label}"
    gap: "{spacing.gap.tight}"
  input-focus:
    borderColor: "{colors.border.focus}"
    borderWidth: 2px          # border/width/selected
  emotion-chip:
    backgroundColor: "{colors.surface.input}"
    textColor: "{colors.text.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "{spacing.inset.chip-y} {spacing.inset.chip-x}"   # 높이 37
    gap: "{spacing.gap.tight}"
    dotSize: 18px             # size/dot
  emotion-chip-selected:
    borderColor: "{colors.border.glass}"
    borderWidth: 1px          # border/width/default
---

# 감각 디자인 시스템

## Overview

감각은 하루의 기억을 사진으로 전시하고, 그 기억을 향으로 만드는 제품입니다. 화면은 배경 위에 유리 패널을 한 겹 올린 구조이고, 버튼 같은 조작 요소는 모두 이 유리 패널 위에 놓입니다.

패널은 배경을 가라앉혀 글자를 읽히게 하지만, 화면 전체가 어둡게 느껴지면 안 됩니다. 패널 불투명도를 80%로 하면 모든 배경에서 글자 대비 기준을 넘지만 화면이 너무 어두워서 **70%**를 골랐습니다. 2026-12-10에 65%를 시도했지만 Main 버튼 글자 대비가 기준에 못 미쳐(밝기 200 벽에서 4.32) 70%로 되돌렸습니다. 대신 패널 뒤에 둘 수 있는 배경 밝기를 제한해서 대비를 지킵니다(Elevation & Depth 참고).

색은 기능을 구분하기보다 분위기를 전하는 데 씁니다. 감정 색(emotion)이 그 역할을 맡습니다.

정확한 Props와 허용 값은 이 문서가 아니라 각 컴포넌트의 Contract에 있습니다. 이 문서와 Contract가 다르면 Contract를 따릅니다.

## Colors

- **글자와 아이콘** (`text.primary`, `icon.primary`): 유리 패널 위의 글자와 아이콘에 씁니다.
- **placeholder** (`text.placeholder`): 입력된 글자와 대비 차이가 작습니다. 그래서 placeholder 문구는 색이 아니라 내용으로도 '입력 예시'라는 것이 드러나게 씁니다.
- **유리 패널 면** (`surface.glass-dark`): 화면의 패널 면이자 Menu Button의 면입니다. 70%로 정한 이유는 Overview에 있습니다.
- **버튼 면** (`surface.glass-light`, `surface.glass-light-pressed`): Button의 면과 눌린 면입니다.
- **테두리** (`border.glass`): 버튼과 Menu Button의 테두리, 키보드 포커스 외곽선, 선택된 감정 칩의 외곽선에 씁니다. 유리 패널에는 테두리를 두지 않습니다.
- **감정 색** (`emotion.*`): 차분한·따뜻한·생기있는·다정한 같은 분위기를 나타냅니다. 이 색에는 대비 기준을 두지 않습니다.
- **향 결과 색** (`scent.*`): 향 결과 화면의 조형물(`sculpture`, `outline-*`, `guide`)과 노트 이름(`note-fresh`·`note-cozy`·`note-calm`), 향료 이름(`ingredient`)에 씁니다. 감정 색처럼 분위기용이며 대비 기준을 두지 않습니다.
- **보조 면과 선**
  - `surface.badge`, `border.badge`: 완료 카드의 아이콘 배지
  - `border.focus`: 입력창 포커스 링
  - `border.divider`: 패널·팝업 안의 구분선
  - `overlay.dim`: 팝업 뒤를 어둡게 덮는 막
  - `surface.grabber`: 시트 위쪽 손잡이
  - `surface.chip`, `surface.chip-selected`: 감정 칩의 면
  - `surface.glass-light-strong`: 시트 안 강조 면(초기 등록완 시안)
  - `surface.glass-section`: 패널 안을 두 구역으로 나눌 때 오른쪽 구역에 한 겹 더 까는 면(Layout & Spacing 참고)
  - `surface.keyboard`, `border.keyboard`: 화면 키보드(시스템 UI 재현용)
- **대비를 다시 계산하는 경우**: 대비 수치는 `surface.glass-dark`, `surface.glass-light`, `surface.glass-light-pressed`, `text.placeholder`의 조합을 전제로 계산했습니다. 이 중 하나라도 바뀌면 대비를 다시 계산합니다.
- **토큰을 참조하는 방법**: 컴포넌트와 제품 화면은 Semantic 토큰만 참조합니다. Atomic(`--ref-`)을 직접 참조하면 역할이 사라지기 때문입니다. 미리보기·문서 페이지는 예외로 Atomic 직접 참조를 허용합니다.

## Typography

- **글꼴**: 모든 글자는 SUIT를 쓰고 같은 자간을 씁니다.
- **스타일별 용도**
  - `title`: 패널 제목
  - `label`: 표의 열·행 이름(머리글)
  - `body`: 버튼 안 글자
- **버튼 문구**
  - 한 줄로 표시하고, 동사로 끝나는 짧은 문장으로 씁니다.
  - 길이는 공백을 포함해 12자 이내를 권장합니다.
  - 아직 말줄임표나 줄바꿈 처리가 없어서, 좁은 폭에 긴 문구를 넣으면 글자가 버튼 밖으로 넘칩니다.
  - 문구를 잘라서 보여주면 의미가 사라지므로 그렇게 하지 않습니다.

## Layout & Spacing

- **기준 기기**: 11인치 iPad Pro(M4·M5 모델) 가로 화면입니다. Figma 프레임 크기는 1210×834입니다.
- **세로 화면**: 세로용 배치는 없습니다. 세로로 들면 화면을 줄이지 않고 "가로 화면으로 돌려 주세요" 안내를 띄웁니다(유리 패널 + `title` 글자).
- **간격 토큰의 용도**
  - `margin.screen-top`, `margin.screen-x`: 화면 가장자리와 패널 사이 여백
  - `gap.section`: 패널과 패널 사이
  - `gap.content`: 패널 제목과 그 아래 내용 사이
  - `gap.tight`: 세로로 쌓은 버튼 사이, 버튼 안 아이콘과 글자 사이
  - `inset.panel`: 패널 안쪽 여백
  - `inset.button-x`, `inset.button-y`: 버튼 안쪽 여백
- **패널 안 구역 나누기**
  - 한 패널 안을 두 구역으로 나눌 때는 세로선을 쓰지 않고, 오른쪽 구역에 `surface.glass-section` 면을 깔아 어둡게 구분합니다(예: 향 결과 화면의 '오늘의 기록' | '향기 해석').
  - 오른쪽 구역 면은 패널의 위·오른쪽·아래 끝까지 채우고, 모서리는 패널이 잘라 줍니다. 그래서 패널 자체의 안쪽 여백은 0으로 두고, 각 구역이 `inset.panel`(25)을 안쪽 여백으로 가집니다.
  - 오른쪽 구역은 면이 한 겹 더 있어 대비가 높아지므로(흰 벽에서도 Main 4.5:1 이상), 버튼은 가능하면 이 구역에 둡니다.
- **버튼 폭과 배치**: 버튼은 기본적으로 글자 길이만큼의 폭입니다. 넓히거나 위치를 정하는 일은 부모 레이아웃이나 배치용 클래스가 맡습니다. 폭은 디자인 값이 아니라 배치 결정이기 때문입니다.
- **CTA**
  - CTA는 화면의 핵심 행동 버튼입니다(예: "이 기억으로 향 만들기").
  - 가로 가운데에 둡니다.
  - 시트 안에서는 시트 폭에 꽉 채웁니다.
  - CTA는 Button `size="L"`로 씁니다.
- **시작 화면 메뉴**
  - 메뉴는 Button이 아니라 **Menu Button**(Components 참고)을 씁니다.
  - Menu Button은 화면 아래쪽 가운데에 **가로로 나란히** 둡니다. 버튼 사이 간격은 `gap.content`(20)입니다.
  - 각 Menu Button은 아이콘 + 글자이며 글자 길이만큼의 폭입니다.

## Elevation & Depth

- **화면의 깊이는 한 겹입니다**: 배경 위에 유리 패널이 한 겹 놓입니다.
- **유리 패널 구성**: 면 `surface.glass-dark`, 배경 흐림, 모서리 `rounded.panel`, 안쪽 여백 `spacing.inset.panel`. 테두리는 두지 않습니다.
- **패널 뒤 배경 밝기**
  - 패널 뒤 배경은 보통 밝기(150~200)보다 밝으면 안 되고, 흰 배경 위에는 유리 패널을 두지 않습니다.
  - 이유: 흰 벽이 비치면 Main 버튼 글자 대비가 기준(4.5:1)에 못 미칩니다. 패널을 70%로 정했기 때문에 이 제한이 필요합니다.
  - 배경 사진이 밝으면 사진의 밝기를 낮춰서 범위 안에 맞춥니다. 사진을 바꿀 수 없으면 패널을 더 어둡게 하는 쪽으로 대비를 지킵니다.

## Shapes

- `rounded.pill`: Button, Menu Button, 알약·원형 배지("분석 완료", 완료 카드 아이콘 배지)
- `rounded.panel`: 유리 패널, 완료 카드
- `rounded.control`: 입력창과 감정 칩
- `rounded.popup`: 팝업창(동의 상세 등). 2026-12-10에 7에서 30으로 바꿔 패널과 같은 둥근 모서리를 씁니다.

## Components

### Button

유리 패널 위에서 쓰는 기본 버튼입니다. Props, 허용 값, 모습 매트릭스, 접근성 체크리스트는 Contract를 따릅니다.

→ [src/components/Button/Button.contract.md](src/components/Button/Button.contract.md)

**선택과 눌림**
- 선택은 `selected`로 표현합니다. 선택형 메뉴에는 `aria-pressed`를 함께 넘깁니다.
- 눌림은 실제로 누르면 자동으로 적용됩니다. `state="Pressed"`는 문서나 시안에서 눌린 모습을 고정해서 보여줄 때만 씁니다.
- 선택과 눌림은 다른 개념이므로 서로 대신 쓰지 않습니다.

**모습**
- `selected=false`는 면과 테두리가 없는 모습입니다. 선택 안 된 메뉴에 씁니다.
- 비활성은 `state="Disabled"`로만 만듭니다. 클릭과 Tab 이동이 함께 막힙니다.
- 비활성 모습(불투명도 40%)은 대비 기준에서 제외합니다.

**포커스**
- 포커스 외곽선은 키보드로 이동할 때만 보입니다. 지우지 않습니다.

**배치와 범위**
- 배치용 클래스는 폭과 위치만 다룹니다.
- 아이콘만 있는 버튼과 페이지 이동은 이 컴포넌트의 범위가 아닙니다.
- 시작 화면 메뉴는 이 컴포넌트가 아니라 Menu Button을 씁니다.

### Menu Button

시작 화면 메뉴 전용 버튼입니다. Button과 **독립된 컴포넌트**이며 Button의 규칙(높이 45/50, `glass-light` 면)을 따르지 않습니다. Props, 모습, 접근성은 Contract를 따릅니다.

→ [src/components/MenuButton/MenuButton.contract.md](src/components/MenuButton/MenuButton.contract.md) · 코드 `MenuButton` · Figma `Menu Button`

- 면 `surface.glass-dark` + 배경 흐림, 테두리 `border.glass`(기본 두께), 모서리 `rounded.pill`
- 높이 80(= `inset.panel` × 2 + 글줄 30), 좌우 여백 `inset.panel`, 아이콘(35)과 글자 사이 `gap.tight`
- 글자는 `body`, 색은 `text.primary`, 아이콘은 `icon.primary`
- **다른 화면으로 이동하면 `href`를 넘겨 링크로** 그립니다. 같은 화면 안의 동작만 버튼으로 그립니다.
- 선택·비활성 모습은 아직 없습니다. 필요하면 Variant를 먼저 추가합니다.

### 감정 색상 칩

사진 등록 화면에서 기억의 분위기를 넷 중 하나 고르는 칩입니다. 화면에서는 묶음 `EmotionChipGroup`으로 씁니다.

→ [src/components/EmotionChip/EmotionChip.contract.md](src/components/EmotionChip/EmotionChip.contract.md) · 코드 `EmotionChipGroup`, `EmotionChip` · Figma `Chip · 감정`

- 선택된 칩에만 `border.glass` 외곽선(기본 두께)을 둡니다.
- 선택 안 된 칩에는 외곽선을 두지 않습니다. Button의 `selected=false`와 같은 규칙입니다.
- 면 `surface.input`, 모서리 `rounded.control`, 감정 색 점 `size.dot`(18), 글자 `label`
- 키보드는 화살표로 이동하면서 바로 선택됩니다(radio group).

### 입력창

한 줄 글자를 입력하는 칸입니다. 이름표 + 입력칸이 한 묶음입니다.

→ [src/components/Input/Input.contract.md](src/components/Input/Input.contract.md) · 코드 `Input` · Figma `Input`

- 입력칸 면 `surface.input`, 테두리 `border.input`, 모서리 `rounded.control`, 안쪽 여백 `inset.input`
- 이름표 `label` 글자 · `text.primary`, 입력값 `text.primary`, 예시 문구 `text.placeholder`. 이름표와 입력값은 색이 아니라 위치(입력칸 밖/안)로 구분합니다.
- 포커스 링 `border.focus`는 마우스로 눌러도 보입니다. 지우지 않습니다.
- 여러 입력창의 이름표 폭 맞추기는 배치 결정입니다(Contract 참고).
- 입력칸 테두리 `border.input`은 흰색 60%입니다. 흰 벽 위에서도 패널과 3:1 이상 차이 나도록 2026-12-10에 31%에서 올렸습니다. 같은 변수를 쓰는 선택 카드(디퓨저·인센스 스틱) 테두리도 함께 진해졌습니다.
- 이름표는 대비 때문에 `text.secondary`가 아니라 `text.primary`를 씁니다(2026-12-10 변경, Contract 6장).

## Do's and Don'ts

**Do**
- 값을 바꿀 때는 Figma Variables를 고치고, JSON을 다시 내보낸 뒤 `npm run tokens`를 실행합니다.
- 새 색·여백·크기가 필요하면 Figma Variables의 Atomic → Semantic에 먼저 등록합니다.
- 선택형 메뉴에는 `selected`와 `aria-pressed`를 함께 씁니다.
- 버튼 문구는 동사로 끝나는 짧은 문장, 공백 포함 12자 이내로 씁니다.
- placeholder는 문구로도 입력 예시임이 드러나게 씁니다.
- 유리 패널 뒤 배경은 보통 밝기(150~200) 이하로 맞춥니다.

**Don't**
- `tokens.css`, `tokens.ts`를 직접 수정하지 않습니다. 다음 `npm run tokens`에서 덮어써집니다.
- 컴포넌트와 제품 화면에서 Atomic(`--ref-`)을 직접 참조하지 않습니다. 미리보기·문서 페이지는 예외입니다.
- 배치용 클래스로 색·여백·크기를 덮어쓰지 않습니다.
- `as any`로 타입 검사를 우회하지 않습니다.
- `state="Pressed"`로 선택 상태를 표시하지 않습니다.
- 배치용 클래스로 비활성처럼 보이게 만들지 않습니다. 클릭과 포커스가 살아 있어서 키보드 사용자를 속입니다.
- 버튼 문구를 잘라서 보여주지 않습니다.
- 포커스 외곽선을 지우지 않습니다(`outline: none`).
- 흰 배경 위에 유리 패널을 두지 않습니다.
- 유리 패널에 흰 테두리를 두지 않습니다.
- 인스턴스 불투명도를 낮추거나 변수로 바꿔서 비활성을 흉내 내지 않습니다. `State=Disabled` 변형을 씁니다.
- 선택 안 된 감정 칩에 외곽선을 두지 않습니다.
- Figma에서 인스턴스를 Detach하고 색을 바꾸지 않습니다. 필요한 Variant가 없으면 컴포넌트에 추가를 요청합니다.
