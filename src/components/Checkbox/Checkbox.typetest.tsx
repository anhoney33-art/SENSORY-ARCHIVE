// 계약 검증용 타입 테스트 — `npm run typecheck`에 포함됩니다. 실행 코드 아님.
import { Checkbox } from './Checkbox';

// ✅ 허용
export const ok1 = <Checkbox checked={false} onChange={() => {}} label="[필수] 동의합니다." />;
export const ok2 = <Checkbox checked onChange={(v: boolean) => v} label="동의" required name="consent" after={<button type="button">자세히</button>} className="layout-fill" />;

// ❌ 차단되어야 함 — 하나라도 통과하면 typecheck가 실패합니다
// @ts-expect-error label 필수
export const no1 = <Checkbox checked onChange={() => {}} />;
// @ts-expect-error checked 필수 (제어 컴포넌트)
export const no2 = <Checkbox onChange={() => {}} label="동의" />;
// @ts-expect-error 인라인 style 금지
export const no3 = <Checkbox checked onChange={() => {}} label="동의" style={{ margin: 4 }} />;
// @ts-expect-error 비활성 모습이 아직 없음
export const no4 = <Checkbox checked onChange={() => {}} label="동의" disabled />;
// @ts-expect-error children 금지 — label 사용
export const no5 = <Checkbox checked onChange={() => {}} label="동의">동의</Checkbox>;
// @ts-expect-error type은 checkbox로 고정
export const no6 = <Checkbox checked onChange={() => {}} label="동의" type="radio" />;
