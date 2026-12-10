// 14 사진구경 176:3643 ⇄ 15 기억 패널 216:1971 (사진을 누르면 열고 닫음)
// 14의 숨은 Button(→ 향 제작)은 화면에 보이지 않아 제외 (02 계획 충돌 4)
import { useState } from 'react';
import { Button } from '../../src';
import type { Go } from '../main';
import { PAST_MEMORY } from '../data';
import galleryWall from '../assets/gallery-wall.jpg';
import dotLively from '../assets/dot-lively.svg';

export function GalleryScreen({ go }: { go: Go }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="screen gallery" data-open={open} aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="visually-hidden" tabIndex={-1} data-screen-title>
        기억 액자 벽
      </h1>
      <button
        type="button"
        className="gallery__wall"
        aria-expanded={open}
        aria-controls="gallery-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <img className="layer-fill" src={galleryWall} alt="" />
        <span className="visually-hidden">{open ? '그날의 순간 닫기' : '액자 속 그날의 순간 보기'}</span>
      </button>

      <div id="gallery-panel" className="glass-panel gallery__panel">
        <header className="panel-header">
          <h2 className="text-display">그날의 순간</h2>
          <p className="text-body">다채로운 향기로 피어오른 기억</p>
        </header>
        <div className="panel-section">
          <h3 className="text-title">오늘의 코멘트</h3>
          <p className="field-box text-label">{PAST_MEMORY.comment}</p>
        </div>
        <div className="panel-section">
          <h3 className="text-title">이날에 깃든 향기</h3>
          {/* Figma 글자는 "활기찬" — 감정 칩 lively의 글자("생기있는")와 다름. 03 리포트에 기록 */}
          <p className="mood-tag mood-tag--input mood-tag--selected">
            <img className="mood-tag__dot" src={dotLively} alt="" />
            {PAST_MEMORY.scentLabel}
          </p>
        </div>
        <Button size="L" label="이 기억의 향 신청하기" className="layout-fill" onClick={() => go('request')} />
      </div>
    </section>
  );
}
