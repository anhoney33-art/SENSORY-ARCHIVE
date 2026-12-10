// 계약 검증용 타입 테스트 — `npm run typecheck`에 포함됩니다. 실행 코드 아님.
import { EmotionChipGroup, EmotionChip } from './EmotionChip';

const noop = () => {};

// ✅ 허용
export const ok1 = <EmotionChipGroup value={null} onChange={noop} aria-label="감정의 색상" />;
export const ok2 = <EmotionChipGroup value="warm" onChange={(m) => m satisfies 'calm' | 'warm' | 'lively' | 'tender'} aria-labelledby="mood-title" moods={['calm', 'warm']} className="layout-wrap" />;
export const ok3 = <EmotionChip mood="tender" selected />;

// ❌ 차단되어야 함 — 하나라도 통과하면 typecheck가 실패합니다
// @ts-expect-error 정의되지 않은 감정
export const no1 = <EmotionChip mood="sad" />;
// @ts-expect-error 글자는 mood에서 정해짐 — label 없음
export const no2 = <EmotionChip mood="calm" label="차분" />;
// @ts-expect-error 정의되지 않은 감정 값
export const no3 = <EmotionChipGroup value="angry" onChange={noop} aria-label="감정" />;
// @ts-expect-error onChange 필수
export const no4 = <EmotionChipGroup value={null} aria-label="감정" />;
// @ts-expect-error 인라인 style 금지
export const no5 = <EmotionChipGroup value={null} onChange={noop} aria-label="감정" style={{ gap: 4 }} />;
// @ts-expect-error children 금지 — 칩은 moods로 정함
export const no6 = <EmotionChipGroup value={null} onChange={noop} aria-label="감정"><span /></EmotionChipGroup>;
// @ts-expect-error role은 radiogroup으로 고정
export const no7 = <EmotionChipGroup value={null} onChange={noop} aria-label="감정" role="listbox" />;
