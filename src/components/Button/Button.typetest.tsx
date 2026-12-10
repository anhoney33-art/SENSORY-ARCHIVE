// 계약 검증용 타입 테스트 — `npm run typecheck`에 포함됩니다. 실행 코드 아님.
import { Button } from './Button';

// ✅ 허용
export const ok1 = <Button />;
export const ok2 = <Button type="Outlined" selected={false} size="L" state="Pressed" align="Left" showIcon icon={<svg />} label="기억 전시관 돌아보기" />;
export const ok3 = <Button htmlType="submit" onClick={() => {}} aria-describedby="hint" aria-pressed={true} className="layout-fill" />;

// ❌ 차단되어야 함 — 하나라도 통과하면 typecheck가 실패합니다
// @ts-expect-error 정의되지 않은 Type (Alternative는 삭제됨)
export const no1 = <Button type="Alternative" />;
// @ts-expect-error 정의되지 않은 Size
export const no2 = <Button size="S" />;
// @ts-expect-error 정의되지 않은 State
export const no3 = <Button state="Hover" />;
// @ts-expect-error 정의되지 않은 Align
export const no4 = <Button align="Right" />;
// @ts-expect-error 인라인 style 금지
export const no5 = <Button style={{ padding: 12 }} />;
// @ts-expect-error children 금지 — label 사용
export const no6 = <Button>버튼</Button>;
// @ts-expect-error disabled 직접 지정 금지 — state="Disabled" 사용
export const no7 = <Button disabled />;
// @ts-expect-error label은 문자열만
export const no8 = <Button label={<b>굵게</b>} />;
