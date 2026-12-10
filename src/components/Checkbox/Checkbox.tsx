import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import './Checkbox.css';

/**
 * Figma 컴포넌트 `Checkbox · 동의` ↔ 코드 Prop 대응
 *
 * | Figma 속성 | Figma 종류   | 코드 Prop | 값      | 기본값 |
 * |-----------|-------------|----------|---------|-------|
 * | State     | Variant(T/F) | checked  | boolean | (필수) |
 * | (없음)     | –           | label    | string  | (필수) | ← 화면의 동의 문구. 상자와 한 묶음
 * | (없음)     | –           | after    | ReactNode | –    | ← 문구 뒤에 붙는 "자세히" 같은 링크·버튼
 *
 * 상자 27 = 글줄 높이(--type-label-line-height), 체크 표시 17 = 상자 − 위아래 5.
 */

type NativeCheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'children' | 'style' | 'className' | 'checked' | 'defaultChecked' | 'onChange' | 'disabled' | 'size'
>;

export interface CheckboxProps extends NativeCheckboxProps {
  /** Figma: State — 체크 여부 */
  checked: boolean;
  /** 체크가 바뀌면 호출됩니다 */
  onChange: (checked: boolean) => void;
  /** 상자 옆 문구이자 접근성 이름 */
  label: string;
  /** 문구 뒤에 두는 링크·버튼 (예: "자세히"). 체크 영역 밖에 그려져 눌러도 체크가 바뀌지 않음 */
  after?: ReactNode;
  /** 배치용 클래스 — 폭·위치만 */
  className?: string;
}

const CheckMark = () => (
  <svg viewBox="0 0 17 17" fill="none" aria-hidden="true">
    <path d="M3.5 8.5L7 12L13.5 5" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Checkbox({ checked, onChange, label, after, id, className, ...rest }: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={['gk-checkbox', className].filter(Boolean).join(' ')}>
      <label className="gk-checkbox__hit" htmlFor={inputId}>
        <input
          {...rest}
          id={inputId}
          type="checkbox"
          className="gk-checkbox__input"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="gk-checkbox__box" aria-hidden="true">
          {checked && <CheckMark />}
        </span>
        <span className="gk-checkbox__label">{label}</span>
      </label>
      {after != null && <span className="gk-checkbox__after">{after}</span>}
    </div>
  );
}

export default Checkbox;
