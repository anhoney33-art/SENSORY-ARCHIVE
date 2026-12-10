// 07 결과 1/2 186:1836 ⇄ 08 결과 2/2 310:2472 — 06에서 0.8초 Ease-out으로 패널이 올라옴
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Button, EMOTION_LABELS } from '../../src';
import type { EmotionMood } from '../../src';
import type { Go } from '../main';
import { NOTES, TODAY } from '../data';
import resultBg from '../assets/result-bg.jpg';
import cat from '../assets/photo-cat.jpg';
import circleTop from '../assets/note-circle-top.svg';
import circleMiddle from '../assets/note-circle-middle.svg';
import circleBase from '../assets/note-circle-base.svg';
import sculpture from '../assets/sculpture-layers.svg';
import groupDotFresh from '../assets/group-dot-fresh.svg';
import groupDotCozy from '../assets/group-dot-cozy.svg';
import groupDotCalm from '../assets/group-dot-calm.svg';
import pageDotActive from '../assets/page-dot-active.svg';
import pageDot from '../assets/page-dot.svg';
import dotCalm from '../assets/dot-calm.svg';
import dotWarm from '../assets/dot-warm.svg';
import dotLively from '../assets/dot-lively.svg';
import dotTender from '../assets/dot-tender.svg';

export const MOOD_DOTS: Record<EmotionMood, string> = { calm: dotCalm, warm: dotWarm, lively: dotLively, tender: dotTender };

const CIRCLES = { fresh: circleTop, cozy: circleMiddle, calm: circleBase } as const;
const GROUP_DOTS = { fresh: groupDotFresh, cozy: groupDotCozy, calm: groupDotCalm } as const;
const SLIDES = ['향기의 구성', '향기 해석'] as const;
/** 드래그로 넘기는 최소 거리 (무대 좌표) */
const SWIPE_MIN = 60;

export function ResultScreen({ go, mood }: { go: Go; mood: EmotionMood }) {
  const [entered, setEntered] = useState(false);
  const [slide, setSlide] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);

  useEffect(() => {
    // 첫 화면을 그린 뒤에 올려야 아래(874)에서 위(50)로 움직임이 보임
    const t = window.setTimeout(() => setEntered(true), 30);
    return () => window.clearTimeout(t);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, id: e.pointerId };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (dx < -SWIPE_MIN) setSlide((s) => Math.min(SLIDES.length - 1, s + 1));
    if (dx > SWIPE_MIN) setSlide((s) => Math.max(0, s - 1));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') setSlide((s) => Math.min(SLIDES.length - 1, s + 1));
    if (e.key === 'ArrowLeft') setSlide((s) => Math.max(0, s - 1));
  };

  return (
    <section className="screen result" data-entered={entered} aria-labelledby="result-title">
      <div className="scene scene--dim" aria-hidden="true">
        <img className="layer-fill" src={resultBg} alt="" />
      </div>
      <p className="analyzed-pill analyzed-pill--leaving" aria-hidden="true">분석 완료!</p>

      <div className="glass-panel result__panel">
        {/* 왼쪽: 오늘의 기록 */}
        <div className="result__record">
          <header className="result__title">
            <p className="text-label">{TODAY.dateLabel}</p>
            <h1 id="result-title" className="text-title" tabIndex={-1} data-screen-title>오늘의 기록</h1>
          </header>
          <img className="result__photo" src={cat} alt="오늘 등록한 사진: 품에 안겨 잠든 고양이" />
          <p className="text-label">{TODAY.summary}</p>
          <p className="mood-tag mood-tag--glass mood-tag--selected">
            <img className="mood-tag__dot" src={MOOD_DOTS[mood]} alt="" />
            <span className="visually-hidden">선택한 감정: </span>
            {EMOTION_LABELS[mood]}
          </p>
          <div className="result__scent">
            <p className="text-label">AI가 해석한 오늘의 향기</p>
            <p className="text-display">{TODAY.scentName}</p>
          </div>
          <div className="result__reason">
            <h2 className="text-title">추천 이유</h2>
            <p className="text-label">{TODAY.reason}</p>
          </div>
        </div>

        {/* 오른쪽: 향 해석 캐러셀 */}
        <div className="result__detail">
          <div
            className="carousel"
            role="region"
            aria-roledescription="캐러셀"
            aria-label="향기 해석"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { drag.current = null; }}
            onKeyDown={onKeyDown}
          >
            <div className="carousel__track" data-slide={slide}>
              <article className="carousel__slide" aria-roledescription="슬라이드" aria-label={`1 / 2 ${SLIDES[0]}`} aria-hidden={slide !== 0}>
                <SlideComposition />
              </article>
              <article className="carousel__slide" aria-roledescription="슬라이드" aria-label={`2 / 2 ${SLIDES[1]}`} aria-hidden={slide !== 1}>
                <SlideInterpretation />
              </article>
            </div>
          </div>

          <div className="carousel__dots" role="group" aria-label="슬라이드 선택">
            {SLIDES.map((name, i) => (
              <button
                key={name}
                type="button"
                className="carousel__dot"
                aria-label={`${i + 1}번째 슬라이드: ${name}`}
                aria-current={slide === i}
                onClick={() => setSlide(i)}
              >
                <img src={slide === i ? pageDotActive : pageDot} alt="" />
              </button>
            ))}
          </div>

          <div className="result__actions">
            <Button type="Outlined" label="다시 추천받기" className="layout-fill" onClick={() => go('make')} />
            {/* 문구는 저장이지만 Figma대로 신청 화면으로 이동 (02 계획 충돌 2 — 디자이너 확인 필요) */}
            <Button type="Main" label="기억으로 저장하기" className="layout-fill" onClick={() => go('request')} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideComposition() {
  return (
    <>
      <header className="slide-header">
        <h2 className="text-title">향기의 구성</h2>
        <p className="text-label">시간이 지날수록 향이 이렇게 바뀌어요.</p>
      </header>
      <div className="composition">
        <span className="composition__flow" aria-hidden="true" />
        <ol className="composition__notes">
          {NOTES.map((n) => (
            <li key={n.key} className="composition__note">
              <span className="composition__circle" data-note={n.key} aria-hidden="true">
                <img src={CIRCLES[n.key]} alt="" />
              </span>
              <span className="text-body">{n.stage}</span>
              <span className="mood-tag mood-tag--glass">{n.mood}</span>
              <span className="text-label composition__ingredients">
                {n.ingredients.map((i) => (
                  <span key={i.name}>{i.name}</span>
                ))}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

function SlideInterpretation() {
  return (
    <>
      <header className="slide-header">
        <h2 className="text-title">향기 해석</h2>
        <p className="text-label">오늘의 감정이 향이 되기까지</p>
      </header>
      <div className="interpretation">
        <div className="interpretation__figure">
          <img className="interpretation__sculpture" src={sculpture} alt="" />
          <ul className="interpretation__labels">
            {NOTES.map((n) => (
              <li key={n.key} className="interpretation__label" data-note={n.key}>
                <span className="interpretation__label-mood">{n.mood}</span>
                <span className="interpretation__label-ing">{n.ingredients.map((i) => i.name).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="interpretation__groups">
          {NOTES.map((n) => (
            <section key={n.key} className="ingredient-group" data-note={n.key} aria-label={n.mood}>
              <p className="ingredient-group__head">
                <img src={GROUP_DOTS[n.key]} alt="" />
                {n.mood}
              </p>
              <dl className="ingredient-group__list">
                {n.ingredients.map((i) => (
                  <div key={i.name}>
                    <dt>{i.name}</dt>
                    <dd>{i.desc}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <p className="text-body interpretation__story">{TODAY.story}</p>
      </div>
    </>
  );
}
