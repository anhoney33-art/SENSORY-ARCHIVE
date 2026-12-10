// 09 향기 신청(배경) 155:3071 → 0.5초 → 10 신청 패널 192:1866 → [향기 신청하기] → 11 신청 완료 199:1902 → 3초 → 01 시작
// 동의 상세 Overlay 206:1973 포함
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Button, Checkbox, Input } from '../../src';
import { CONSENT_DETAIL, CONSENT_TEXT, NOTES, PRODUCTS, REQUEST, TIMING, TODAY } from '../data';
import type { ProductKey } from '../data';
import requestBg from '../assets/request-bg-dimmed.jpg';
import chevronDown from '../assets/icon-chevron-down.svg';
import chevronUp from '../assets/icon-chevron-up.svg';
import dotSmCalm from '../assets/dot-sm-calm.svg';
import dotSmTender from '../assets/dot-sm-tender.svg';
import dotSmWarm from '../assets/dot-sm-warm.svg';
import iconDiffuser from '../assets/icon-diffuser.svg';
import iconIncense from '../assets/icon-incense.svg';
import iconClose from '../assets/icon-close.svg';
import iconSend from '../assets/icon-send.svg';

/** Figma 151:1728 — 노트별 점 (차분한·다정한·따뜻한 순) */
const ACCORDION_DOTS = [dotSmCalm, dotSmTender, dotSmWarm];
const PRODUCT_ICONS: Record<ProductKey, string> = { diffuser: iconDiffuser, incense: iconIncense };

type Phase = 'background' | 'form' | 'complete';

export function RequestScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('background');
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState<ProductKey>('diffuser');
  const [consent, setConsent] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const detailTrigger = useRef<HTMLButtonElement>(null);
  const completeTitle = useRef<HTMLHeadingElement>(null);
  const accordionId = useId();

  useEffect(() => {
    const t = window.setTimeout(() => setPhase('form'), TIMING.requestPanel);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== 'complete') return;
    completeTitle.current?.focus({ preventScroll: true });
    const t = window.setTimeout(onDone, TIMING.completeReturn);
    return () => window.clearTimeout(t);
  }, [phase, onDone]);

  const closeDetail = () => {
    setDetailOpen(false);
    detailTrigger.current?.focus();
  };

  return (
    <section className="screen request" data-phase={phase} aria-labelledby="request-title">
      <div className="scene scene--dim" aria-hidden="true">
        <img className="layer-fill" src={requestBg} alt="" />
      </div>

      <form
        className="glass-panel request__panel"
        onSubmit={(e) => { e.preventDefault(); if (consent) setPhase('complete'); }}
      >
        <header className="request__title">
          <p className="text-label text-secondary">{REQUEST.period}</p>
          <h1 id="request-title" className="text-title" tabIndex={-1} data-screen-title>나의 향기 신청</h1>
        </header>

        {/* Scent Accordion 151:1721 ⇄ 151:1728 */}
        <div className="accordion" data-open={open}>
          <button
            type="button"
            className="accordion__header"
            aria-expanded={open}
            aria-controls={accordionId}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="accordion__titles">
              <span className="text-label">{REQUEST.month}</span>
              <span className="text-title">{TODAY.scentName}</span>
            </span>
            <img className="accordion__chevron" src={open ? chevronUp : chevronDown} alt="" />
          </button>
          <div className="accordion__body" id={accordionId}>
            <ul className="accordion__notes">
              {NOTES.map((n, i) => (
                <li key={n.key} className="text-label">
                  <img src={ACCORDION_DOTS[i]} alt="" />
                  {n.ingredients.map((x) => x.name).join(' · ')}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product Choice — 하나만 고르는 선택 */}
        <fieldset className="product-choice">
          <legend className="visually-hidden">향 제품 종류</legend>
          {PRODUCTS.map((p) => (
            <label key={p.key} className="product-card" data-selected={product === p.key}>
              <input
                type="radio"
                name="product"
                value={p.key}
                checked={product === p.key}
                onChange={() => setProduct(p.key)}
                className="product-card__input"
              />
              <img className="product-card__icon" src={PRODUCT_ICONS[p.key]} alt="" />
              <span className="product-card__text">
                <span className="product-card__name">{p.name}</span>
                <span className="text-label text-secondary">{p.desc}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <fieldset className="request__shipping">
          <legend className="text-title">배송지 입력</legend>
          <div className="request__fields">
            <Input label="수령인" name="name" placeholder="예: 홍길동" autoComplete="name" />
            <Input label="연락처" name="tel" type="tel" placeholder="예: 010-1234-5678" autoComplete="tel" />
            <Input label="주소" name="address" placeholder="예: 서울시 ○○구 ○○로 12, 101호" autoComplete="street-address" />
          </div>
        </fieldset>

        <Checkbox
          checked={consent}
          onChange={setConsent}
          label={CONSENT_TEXT}
          name="consent"
          after={
            <button
              ref={detailTrigger}
              type="button"
              className="text-link"
              aria-haspopup="dialog"
              onClick={() => setDetailOpen(true)}
            >
              자세히
            </button>
          }
        />

        <span className="request__spacer" aria-hidden="true" />

        <Button
          htmlType="submit"
          size="L"
          label="향기 신청하기"
          state={consent ? 'Default' : 'Disabled'}
          className="layout-fill"
        />
      </form>

      {/* 11 신청 완료 */}
      {phase === 'complete' && (
        <div className="glass-panel complete-card" role="status">
          <span className="complete-card__badge" aria-hidden="true">
            <img src={iconSend} alt="" />
          </span>
          <h2 ref={completeTitle} className="complete-card__title" tabIndex={-1}>신청 완료</h2>
          <p className="complete-card__sub">오늘의 기억이 향기가 되어 곧 찾아갈게요.</p>
        </div>
      )}

      {detailOpen && <ConsentDetail onClose={closeDetail} />}
    </section>
  );
}

/** 동의 상세 Overlay 206:1973 */
function ConsentDetail({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialog.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
  }, []);

  // Esc로 닫기, Tab은 팝업 안에서만 돌게
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { e.stopPropagation(); onClose(); return; }
    if (e.key !== 'Tab' || !dialog.current) return;
    const items = dialog.current.querySelectorAll<HTMLElement>('button');
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  return (
    <div className="overlay" onKeyDown={onKeyDown}>
      <button type="button" className="overlay__dim" tabIndex={-1} aria-label="닫기" onClick={onClose} />
      <div ref={dialog} className="popup" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="popup__header">
          <h2 id={titleId} className="popup__title">{CONSENT_DETAIL.title}</h2>
          <button type="button" className="popup__close" aria-label="닫기" onClick={onClose}>
            <img src={iconClose} alt="" />
          </button>
        </header>
        <p className="popup__intro">{CONSENT_DETAIL.intro}</p>
        <hr className="popup__divider" />
        <dl className="popup__items">
          {CONSENT_DETAIL.items.map((it) => (
            <div key={it.term}>
              <dt>{it.term}</dt>
              <dd>{it.desc}</dd>
            </div>
          ))}
        </dl>
        <Button label="확인" className="layout-fill" onClick={onClose} data-autofocus="" />
      </div>
    </div>
  );
}
