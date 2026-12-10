// 계약 검증용 타입 테스트 — `npm run typecheck`에 포함됩니다. 실행 코드 아님.
import { Input } from './Input';

// ✅ 허용
export const ok1 = <Input label="수령인" placeholder="예: 홍길동" />;
export const ok2 = <Input label="연락처" type="tel" placeholder="예: 010-1234-5678" value="" onChange={() => {}} autoComplete="tel" />;
export const ok3 = <Input label="주소" name="address" required aria-describedby="address-hint" className="layout-fill" />;

// ❌ 차단되어야 함 — 하나라도 통과하면 typecheck가 실패합니다
// @ts-expect-error label 필수 (이름표 없는 입력칸은 화면 낭독기가 읽지 못함)
export const no1 = <Input placeholder="예: 홍길동" />;
// @ts-expect-error 정의되지 않은 type
export const no2 = <Input label="비밀번호" type="password" />;
// @ts-expect-error 인라인 style 금지
export const no3 = <Input label="수령인" style={{ padding: 8 }} />;
// @ts-expect-error 비활성 모습이 아직 없음
export const no4 = <Input label="수령인" disabled />;
// @ts-expect-error children 금지
export const no5 = <Input label="수령인">홍길동</Input>;
// @ts-expect-error label은 문자열만
export const no6 = <Input label={<b>수령인</b>} />;
