// 계약 검증용 타입 테스트 — `npm run typecheck`에 포함됩니다. 실행 코드 아님.
import { MenuButton } from './MenuButton';

// ✅ 허용
export const ok1 = <MenuButton label="기억 전시관 돌아보기" href="/gallery" icon={<svg />} />;
export const ok2 = <MenuButton label="오늘의 기억 전시하기" onClick={() => {}} icon={<svg />} />;
export const ok3 = <MenuButton label="둘러보기" href="/tour" target="_blank" rel="noopener" className="layout-center" />;
export const ok4 = <MenuButton label="저장" htmlType="submit" aria-describedby="hint" />;

// ❌ 차단되어야 함 — 하나라도 통과하면 typecheck가 실패합니다
// @ts-expect-error label 필수
export const no1 = <MenuButton href="/gallery" />;
// @ts-expect-error label은 문자열만
export const no2 = <MenuButton label={<b>굵게</b>} />;
// @ts-expect-error 인라인 style 금지
export const no3 = <MenuButton label="메뉴" style={{ padding: 12 }} />;
// @ts-expect-error children 금지 — label 사용
export const no4 = <MenuButton label="메뉴">메뉴</MenuButton>;
// @ts-expect-error 비활성 모습이 아직 없음
export const no5 = <MenuButton label="메뉴" disabled />;
// @ts-expect-error 링크에는 htmlType을 줄 수 없음
export const no6 = <MenuButton label="메뉴" href="/x" htmlType="submit" />;
// @ts-expect-error Button의 속성(size)은 받지 않음 — 다른 컴포넌트
export const no7 = <MenuButton label="메뉴" size="L" />;
