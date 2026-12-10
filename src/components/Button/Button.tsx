import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

/**
 * Figma 컴포넌트 `Button` ↔ 코드 Prop 대응
 *
 * | Figma 속성   | Figma 종류     | 코드 Prop   | 값                                  | 기본값     |
 * |-------------|---------------|------------|-------------------------------------|-----------|
 * | Type        | Variant       | type       | 'Main' | 'Outlined'                 | 'Main'    |
 * | Selected    | Variant(T/F)  | selected   | boolean                             | true      |
 * | Size        | Variant       | size       | 'M' | 'L'                           | 'M'       |
 * | State       | Variant       | state      | 'Default' | 'Pressed' | 'Disabled' | 'Default' |
 * | Align       | Variant       | align      | 'Left' | 'Center'                   | 'Center'  |
 * | Show Icon   | Boolean       | showIcon   | boolean                             | false     |
 * | Icon        | Instance Swap | icon       | ReactNode                           | –         |
 * | Label       | Text          | label      | string                              | '버튼'     |
 */

export const BUTTON_TYPES = ['Main', 'Outlined'] as const;
export const BUTTON_SIZES = ['M', 'L'] as const;
export const BUTTON_STATES = ['Default', 'Pressed', 'Disabled'] as const;
export const BUTTON_ALIGNS = ['Left', 'Center'] as const;

export type ButtonType = (typeof BUTTON_TYPES)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];
export type ButtonState = (typeof BUTTON_STATES)[number];
export type ButtonAlign = (typeof BUTTON_ALIGNS)[number];

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type' | 'children' | 'disabled' | 'style'
>;

export interface ButtonProps extends NativeButtonProps {
  /** Figma: Type */
  type?: ButtonType;
  /**
   * Figma: Selected
   * - false면 면과 테두리가 사라집니다 (예: 시작 화면의 선택되지 않은 메뉴 버튼).
   */
  selected?: boolean;
  /** Figma: Size */
  size?: ButtonSize;
  /**
   * Figma: State
   * - 'Pressed'는 눌린 모습을 고정할 때만 씁니다. 실제로 누를 때는 자동으로 적용됩니다.
   * - 'Disabled'는 버튼을 비활성화합니다.
   */
  state?: ButtonState;
  /** Figma: Align */
  align?: ButtonAlign;
  /** Figma: Show Icon */
  showIcon?: boolean;
  /** Figma: Icon (Instance Swap) — currentColor로 그려진 아이콘을 넣으세요 */
  icon?: ReactNode;
  /** Figma: Label */
  label?: string;
  /** HTML button의 type 속성 (Figma의 Type과 이름이 겹쳐 분리) */
  htmlType?: 'button' | 'submit' | 'reset';
}

export function Button({
  type = 'Main',
  selected = true,
  size = 'M',
  state = 'Default',
  align = 'Center',
  showIcon = false,
  icon,
  label = '버튼',
  htmlType = 'button',
  className,
  ...rest
}: ButtonProps) {
  const disabled = state === 'Disabled';
  const classes = ['gk-button', className].filter(Boolean).join(' ');

  return (
    <button
      {...rest}
      type={htmlType}
      className={classes}
      data-type={type}
      data-selected={selected ? 'true' : 'false'}
      data-size={size}
      data-state={state}
      data-align={align}
      disabled={disabled}
      aria-disabled={disabled || undefined}
    >
      {showIcon && icon != null && (
        <span className="gk-button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="gk-button__label">{label}</span>
    </button>
  );
}

export default Button;
