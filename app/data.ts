// 고정 예시 데이터 (02 계획 3-D·3-E) — 백엔드가 없어 Figma 문구를 그대로 씁니다.

export const SCREENS = ['start', 'register', 'make', 'result', 'request', 'browse', 'gallery'] as const;
export type Screen = (typeof SCREENS)[number];

export const isScreen = (v: string): v is Screen => (SCREENS as readonly string[]).includes(v);

/** Figma 프로토타입 시간 (ms) — 02 계획 "전환 시간" */
export const TIMING = {
  registerPlace: 500, // 02 빈 액자 → 03 사진 걸림
  makePanel: 500, // 04 조형물 → 05 해석 중 패널
  makeAnalyzed: 1500, // 05 → 06 "분석 완료!"
  makeResult: 1500, // 06 → 07 결과
  requestPanel: 500, // 09 배경 → 10 신청 패널
  completeReturn: 3000, // 11 완료 → 01 시작 (Figma 0.8초 → 3초, 02 계획 3-N)
} as const;

/** 세로 화면 안내 (08 계획 S2, 사용자 확정 문구) */
export const ORIENTATION_NOTICE = '가로 화면으로 돌려 주세요';

export const TODAY = {
  photoComment: '편집 중, 내 품에 안겨 잠든 고양이가 참 귀여웠다.',
  dateLabel: '2026. 12. 03 · 늦은 저녁',
  summary: '늦은 저녁, 편집 일을 하는 중 고양이의 애교를 보고 고된 마음이 사라짐.',
  scentName: '고요한 밤의 작은 위로',
  reason: '고된 일상 속 작은 애정이 가져다준 위로와 정서적 안정감을 담은 향기입니다.',
  story:
    '늦은 저녁까지 이어진 작업의 피로가 고양이의 작은 애교로 녹아내리는 순간을 향으로 표현했습니다. 은은한 상쾌함에서 시작해 포근한 달콤함으로 이어지며, 마지막에는 따스하고 고요한 여운을 남깁니다.',
} as const;

export type NoteKey = 'fresh' | 'cozy' | 'calm';

export interface Note {
  key: NoteKey;
  stage: string;
  mood: string;
  ingredients: { name: string; desc: string }[];
}

export const NOTES: Note[] = [
  {
    key: 'fresh',
    stage: '탑 노트',
    mood: '상쾌함',
    ingredients: [
      { name: '베르가못', desc: '지친 마음을 깨우는 은은한 상쾌함' },
      { name: '캐모마일', desc: '긴장을 풀어 주는 부드러운 안도' },
    ],
  },
  {
    key: 'cozy',
    stage: '미들 노트',
    mood: '포근함',
    ingredients: [
      { name: '코튼', desc: '고양이 털처럼 포근한 다정함' },
      { name: '바닐라', desc: '고된 마음을 녹이는 달콤한 애정' },
    ],
  },
  {
    key: 'calm',
    stage: '베이스 노트',
    mood: '고요한 여운',
    ingredients: [
      { name: '화이트 머스크', desc: '곁에 오래 머무는 편안함' },
      { name: '샌달우드', desc: '따스하고 고요한 안정' },
    ],
  },
];

export const REQUEST = {
  period: '2026. 12 · 한 달의 감각 기록을 모아 만든 향',
  month: '12월 신청 향기',
} as const;

export const PRODUCTS = [
  { key: 'diffuser', name: '디퓨저 (120ml)', desc: '공간에 머무는 향' },
  { key: 'incense', name: '인센스 스틱', desc: '짧은 몰입의 선향' },
] as const;
export type ProductKey = (typeof PRODUCTS)[number]['key'];

export const CONSENT_TEXT = '[필수] 감각 기록을 향 조향에 활용하는 데 동의합니다.';

export const CONSENT_DETAIL = {
  title: '감각 기록 활용 동의 (필수)',
  intro: '나만의 향을 만들기 위해 아래와 같이 감각 기록을 활용합니다.',
  items: [
    { term: '수집 항목', desc: '업로드한 사진의 색감 정보, 오늘의 코멘트, 선택한 감정 키워드' },
    { term: '이용 목적', desc: '개인 맞춤 향 조향 및 향기 큐레이션 제공' },
    { term: '보유 기간', desc: '향 제작·배송 완료 후 6개월 보관 뒤 안전하게 파기' },
    { term: '동의 거부 시', desc: '동의를 거부할 수 있으며, 이 경우 맞춤 향 신청이 제한됩니다.' },
  ],
} as const;

export const PAST_MEMORY = {
  comment: '쉬다가 한컷',
  scentLabel: '활기찬',
} as const;
