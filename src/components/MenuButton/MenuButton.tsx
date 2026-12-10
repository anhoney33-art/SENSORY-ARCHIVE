import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import './MenuButton.css';

/**
 * Figma 컴포넌트 `Menu Button` ↔ 코드 Prop 대응
 *
 * | Figma 속성 | Figma 종류     | 코드 Prop | 값        | 기본값 |
 * |-----------|---------------|----------|-----------|-------|
 * | Label     | Text          | label    | string    | (필수) |
 * | Icon      | Instance Swap | icon     | ReactNode | –     |
 * | (없음)     | –             | href     | string    | –     | ← 있으면 링크(<a>), 없으면 버튼(<button>)
 *
 * 시작 화면 메뉴 전용입니다. Button과 별개의 컴포넌트이며 Button의 규칙(높이 45/50, glass-light 면)을 따르지 않습니다.
 */

interface MenuButtonBaseProps {
  /** Figma: Label — 보이는 이름이자 접근성 이름 */
  label: string;
  /** Figma: Icon (Instance Swap) — currentColor로 그려진 아이콘을 넣으세요 */
  icon?: ReactNode;
  /** 배치용 클래스 — 폭·위치만 */
  className?: string;
}

type NativeAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'style' | 'className' | 'href'>;
type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'type' | 'children' | 'disabled' | 'style' | 'className'
>;

/** 다른 화면으로 이동할 때 — 링크로 그려집니다 (새 탭 열기·주소 복사 가능) */
export interface MenuButtonLinkProps extends MenuButtonBaseProps, NativeAnchorProps {
  href: string;
  htmlType?: never;
}

/** 같은 화면 안에서 동작만 할 때 — 버튼으로 그려집니다 */
export interface MenuButtonActionProps extends MenuButtonBaseProps, NativeButtonProps {
  href?: undefined;
  /** HTML button의 type 속성 */
  htmlType?: 'button' | 'submit' | 'reset';
}

export type MenuButtonProps = MenuButtonLinkProps | MenuButtonActionProps;

export function MenuButton(props: MenuButtonProps) {
  const { label, icon, className } = props;
  const classes = ['gk-menu-button', className].filter(Boolean).join(' ');
  const content = (
    <>
      {icon != null && (
        <span className="gk-menu-button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="gk-menu-button__label">{label}</span>
    </>
  );

  if (props.href !== undefined) {
    const { label: _l, icon: _i, className: _c, href, htmlType: _h, ...rest } = props;
    return (
      <a {...rest} href={href} className={classes}>
        {content}
      </a>
    );
  }

  const { label: _l, icon: _i, className: _c, href: _href, htmlType = 'button', ...rest } = props;
  return (
    <button {...rest} type={htmlType} className={classes}>
      {content}
    </button>
  );
}

export default MenuButton;
