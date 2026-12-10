// 13 둘러보기 176:3370 — Figma의 투명 핫스팟 2개를 이름 있는 버튼으로 (02 계획 3-H)
import type { Go } from '../main';
import browseBg from '../assets/browse-bg.jpg';

export function BrowseScreen({ go }: { go: Go }) {
  return (
    <section className="screen browse" aria-labelledby="browse-title">
      <img className="layer-fill" src={browseBg} alt="" />
      <h1 id="browse-title" className="visually-hidden" tabIndex={-1} data-screen-title>
        전시관 둘러보기
      </h1>
      <nav aria-label="전시관 공간">
        <button type="button" className="hotspot hotspot--arch" onClick={() => go('request')}>
          <span className="hotspot__name">MD 숍 — 향기 신청</span>
        </button>
        <button type="button" className="hotspot hotspot--wall" onClick={() => go('gallery')}>
          <span className="hotspot__name">기억 액자 벽 — 사진 구경</span>
        </button>
      </nav>
    </section>
  );
}
