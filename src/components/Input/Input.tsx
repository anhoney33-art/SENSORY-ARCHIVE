import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import './Input.css';

/**
 * Figma 컴포넌트 `Input` ↔ 코드 Prop 대응
 *
 * | Figma 속성        | Figma 종류 | 코드 Prop     | 값                       | 기본값  |
 * |------------------|-----------|--------------|--------------------------|--------|
 * | Label            | Text      | label        | string                   | (필수)  |
 * | Placeholder      | Text      | placeholder  | string                   | –      |
 * | Show Placeholder | Boolean   | (자동)        | 값이 비어 있으면 보임       | –      |
 * | Value            | Text      | value / defaultValue | string            | –      |
 * | Focused          | Boolean   | (자동)        | 입력칸에 포커스가 있으면 표시 | –      |
 * | (없음)            | –         | type         | 'text' | 'tel' | 'email'  | 'text' |
 */

export const INPUT_TYPES = ['text', 'tel', 'email'] as const;
export type InputType = (typeof INPUT_TYPES)[number];

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'children' | 'disabled' | 'style' | 'className' | 'size'
>;

export interface InputProps extends NativeInputProps {
  /** Figma: Label — 입력칸 왼쪽의 이름표이자 접근성 이름 */
  label: string;
  /**
   * Figma: Placeholder — 입력 예시. 색 대비가 낮으므로 문구로도 예시임이 드러나게 씁니다 (예: "예: 홍길동").
   * 이름표 대신 쓰지 않습니다.
   */
  placeholder?: string;
  /** 입력 종류 — 모바일 키보드가 바뀝니다 */
  type?: InputType;
  /** 배치용 클래스 — 폭·위치만 */
  className?: string;
}

export function Input({ label, type = 'text', id, className, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={['gk-input', className].filter(Boolean).join(' ')}>
      <label className="gk-input__label" htmlFor={inputId}>
        {label}
      </label>
      <input {...rest} id={inputId} type={type} className="gk-input__field" />
    </div>
  );
}

export default Input;
