// 01 시작 — Figma 155:2801
import { MenuButton } from '../../src';
import type { Go } from '../main';
import startBg from '../assets/start-bg.jpg';
import iconGallery from '../assets/icon-gallery.svg';
import iconImagePlus from '../assets/icon-image-plus.svg';

export function StartScreen({ go }: { go: Go }) {
  return (
    <section className="screen" aria-labelledby="start-title">
      <img className="layer-fill" src={startBg} alt="" />
      <h1 id="start-title" className="visually-hidden" tabIndex={-1} data-screen-title>
        감각 — 기억 전시관
      </h1>
      <nav className="start-menu" aria-label="시작 메뉴">
        <MenuButton
          href="#browse"
          onClick={(e) => { e.preventDefault(); go('browse'); }}
          icon={<img className="icon-asset" src={iconGallery} alt="" />}
          label="돌아보기"
        />
        <MenuButton
          href="#register"
          onClick={(e) => { e.preventDefault(); go('register'); }}
          icon={<span className="icon-slot icon-slot--dim"><img src={iconImagePlus} alt="" /></span>}
          label="오늘의 기억 전시하기"
        />
      </nav>
    </section>
  );
}
