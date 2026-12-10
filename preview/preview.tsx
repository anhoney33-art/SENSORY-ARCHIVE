import { Fragment, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/tokens/tokens.css';
import { Button, BUTTON_TYPES, BUTTON_SIZES, BUTTON_STATES, MenuButton, EmotionChipGroup, Input } from '../src';
import type { EmotionMood } from '../src';

const ImagePlus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 5h6M19 2v6" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
    <path d="m3 16 5-5 9 9" />
    <circle cx="9" cy="8" r="1.5" />
  </svg>
);

const Gallery = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="12" height="18" rx="2" fill="currentColor" stroke="none" />
    <path d="M6 5v14M3 7v10" />
  </svg>
);

function MoodAndForm() {
  const [mood, setMood] = useState<EmotionMood | null>('lively');
  return (
    <>
      <section className="pv-panel pv-col">
        <h2 id="mood-title">감정의 색상 (EmotionChipGroup)</h2>
        <EmotionChipGroup value={mood} onChange={setMood} aria-labelledby="mood-title" />
        <Button type="Main" size="L" label="이 기억으로 향 만들기" state={mood ? 'Default' : 'Disabled'} />
      </section>
      <section className="pv-panel pv-col pv-form">
        <h2>배송지 입력 (Input)</h2>
        <Input label="수령인" placeholder="예: 홍길동" />
        <Input label="연락처" type="tel" placeholder="예: 010-1234-5678" defaultValue="010-2345-6789" />
        <Input label="주소" placeholder="예: 서울시 OO구 OO로 12, 101호" />
      </section>
    </>
  );
}

function Preview() {
  return (
    <div className="pv">
      {BUTTON_SIZES.map((size) => (
        <section key={size} className="pv-panel">
          <h2>Size {size}</h2>
          <div className="pv-grid">
            <span />
            {BUTTON_STATES.map((s) => <span key={s} className="pv-head">{s}</span>)}
            {[...BUTTON_TYPES.map((type) => ({ type, selected: true })), { type: 'Main' as const, selected: false }].map(({ type, selected }) => (
              <Fragment key={type + selected}>
                <span className="pv-head">{selected ? type : 'Selected=false'}</span>
                {BUTTON_STATES.map((state) => (
                  <Button key={type + selected + state} type={type} selected={selected} size={size} state={state} label="버튼" />
                ))}
              </Fragment>
            ))}
          </div>
        </section>
      ))}
      <section className="pv-panel pv-col">
        <h2>시작 화면 메뉴 (Menu Button)</h2>
        <div className="pv-row">
          <MenuButton href="#gallery" icon={<Gallery />} label="돌아보기" />
          <MenuButton icon={<ImagePlus />} label="오늘의 기억 전시하기" onClick={() => {}} />
        </div>
      </section>
      <MoodAndForm />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Preview />);
