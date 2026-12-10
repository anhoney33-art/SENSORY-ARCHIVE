import { useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent } from 'react';
import './EmotionChip.css';

/**
 * Figma 컴포넌트 `Chip · 감정` ↔ 코드 Prop 대응
 *
 * | Figma 속성 | Figma 종류 | 코드 Prop  | 값                                         | 기본값 |
 * |-----------|-----------|-----------|--------------------------------------------|-------|
 * | Mood      | Variant   | mood      | 'calm' | 'warm' | 'lively' | 'tender'      | (필수) |
 * | State     | Variant   | selected  | boolean (Default=false, Selected=true)     | false |
 *
 * Figma의 Mood 값(차분한·따뜻한·생기있는·다정한)은 코드에서 감정 색 토큰 이름(calm·warm·lively·tender)으로 씁니다.
 * 보이는 글자는 mood에서 정해지며 바꿀 수 없습니다.
 */

export const EMOTION_MOODS = ['calm', 'warm', 'lively', 'tender'] as const;
export type EmotionMood = (typeof EMOTION_MOODS)[number];

export const EMOTION_LABELS: Record<EmotionMood, string> = {
  calm: '차분한',
  warm: '따뜻한',
  lively: '생기있는',
  tender: '다정한',
};

export interface EmotionChipProps {
  /** Figma: Mood */
  mood: EmotionMood;
  /** Figma: State — true면 흰 테두리 */
  selected?: boolean;
  /** 키보드 Tab 순서 — EmotionChipGroup이 정합니다 */
  tabIndex?: number;
  onClick?: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

/**
 * 감정 칩 하나. 혼자 쓰지 말고 EmotionChipGroup 안에서 씁니다
 * (radio 역할이라 묶음이 있어야 화면 낭독기가 "넷 중 하나"로 읽습니다).
 */
export function EmotionChip({ mood, selected = false, tabIndex, onClick, onKeyDown, buttonRef }: EmotionChipProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={tabIndex}
      className="gk-emotion-chip"
      data-mood={mood}
      data-selected={selected ? 'true' : 'false'}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      <span className="gk-emotion-chip__dot" aria-hidden="true" />
      <span className="gk-emotion-chip__label">{EMOTION_LABELS[mood]}</span>
    </button>
  );
}

type NativeDivProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'style' | 'onChange' | 'role' | 'className'>;

export interface EmotionChipGroupProps extends NativeDivProps {
  /** 선택된 감정. 아무것도 고르지 않았으면 null */
  value: EmotionMood | null;
  /** 감정을 고르면 호출됩니다 */
  onChange: (mood: EmotionMood) => void;
  /** 묶음의 접근성 이름 (예: "감정의 색상") — 보이는 제목이 있으면 aria-labelledby를 대신 써도 됩니다 */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /** 보여줄 감정과 순서. 기본은 네 가지 모두 */
  moods?: readonly EmotionMood[];
  /** 배치용 클래스 — 폭·위치만 */
  className?: string;
}

/** 감정 칩 묶음 — 넷 중 하나를 고르는 radio group. 화살표 키로 이동하면서 바로 선택됩니다. */
export function EmotionChipGroup({
  value,
  onChange,
  moods = EMOTION_MOODS,
  className,
  ...rest
}: EmotionChipGroupProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusIndex = value ? Math.max(0, moods.indexOf(value)) : 0;

  const move = (from: number, delta: number | 'first' | 'last') => {
    const last = moods.length - 1;
    const next = delta === 'first' ? 0 : delta === 'last' ? last : (from + delta + moods.length) % moods.length;
    onChange(moods[next]);
    refs.current[next]?.focus();
  };

  const onKeyDown = (index: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(index, 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(index, -1); }
    else if (e.key === 'Home') { e.preventDefault(); move(index, 'first'); }
    else if (e.key === 'End') { e.preventDefault(); move(index, 'last'); }
  };

  return (
    <div {...rest} role="radiogroup" className={['gk-emotion-chip-group', className].filter(Boolean).join(' ')}>
      {moods.map((mood, i) => (
        <EmotionChip
          key={mood}
          mood={mood}
          selected={value === mood}
          tabIndex={i === focusIndex ? 0 : -1}
          onClick={() => onChange(mood)}
          onKeyDown={onKeyDown(i)}
          buttonRef={(el) => { refs.current[i] = el; }}
        />
      ))}
    </div>
  );
}

export default EmotionChipGroup;
