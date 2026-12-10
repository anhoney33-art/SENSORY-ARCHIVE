// 02 사진등록(빈 액자) 176:3455 → 0.5초 → 03 사진등록(등록완) 155:2818 — Smart Animate 1.2초
import { useEffect, useState } from 'react';
import { Button, EmotionChipGroup } from '../../src';
import type { EmotionMood } from '../../src';
import type { Go } from '../main';
import { TIMING, TODAY } from '../data';
import emptyFrame from '../assets/register-empty-frame.jpg';
import wall from '../assets/register-wall.jpg';
import cat from '../assets/photo-cat.jpg';

interface Props {
  go: Go;
  mood: EmotionMood | null;
  onMoodChange: (mood: EmotionMood) => void;
}

export function RegisterScreen({ go, mood, onMoodChange }: Props) {
  // 실제 업로드 대신 0.5초 뒤 예시 사진이 걸리는 연출 (02 계획 3-D)
  const [placed, setPlaced] = useState(false);
  const [comment, setComment] = useState<string>(TODAY.photoComment);

  useEffect(() => {
    const t = window.setTimeout(() => setPlaced(true), TIMING.registerPlace);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section className="screen register" data-placed={placed} aria-labelledby="register-title">
      <div className="scene scene--dim" aria-hidden="true">
        <img className="register__frame" src={emptyFrame} alt="" />
        <img className="register__wall" src={wall} alt="" />
      </div>

      <form
        className="glass-panel register__panel"
        onSubmit={(e) => { e.preventDefault(); if (mood) go('make'); }}
      >
        <header className="panel-header">
          <h1 id="register-title" className="text-display" tabIndex={-1} data-screen-title>
            오늘의 순간을 기록하세요.
          </h1>
          <p className="text-body">당신의 기억이 향기로 피어오릅니다.</p>
        </header>

        <div className="panel-section">
          <label className="text-title" htmlFor="register-comment">오늘의 코멘트</label>
          <textarea
            id="register-comment"
            className="field-area"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={1}
            placeholder="예: 오늘 마음에 남은 장면"
          />
        </div>

        <div className="panel-section">
          <h2 id="register-mood" className="text-title">어떠한 향으로 남길까요?</h2>
          <EmotionChipGroup value={mood} onChange={onMoodChange} aria-labelledby="register-mood" />
        </div>

        <Button
          htmlType="submit"
          size="L"
          label="이 기억으로 향 만들기"
          state={mood ? 'Default' : 'Disabled'}
          className="layout-fill"
        />
      </form>

      {/* 액자에 걸리는 사진 — 맨 위 층, Figma image 36 */}
      <div className="register__photo">
        <img src={cat} alt="오늘 등록한 사진: 품에 안겨 잠든 고양이" />
      </div>
    </section>
  );
}
