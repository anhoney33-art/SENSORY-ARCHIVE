// 04 향 제작 155:2851 → 0.5초 → 05 해석 중 패널 184:1824 → 1.5초 → 06 "분석 완료!" 155:2860 → 1.5초 → 07 결과
import { useEffect, useState } from 'react';
import type { Go } from '../main';
import { TIMING } from '../data';
import makeBg from '../assets/make-bg.jpg';
import loading from '../assets/make-loading.png';
import resultBg from '../assets/result-bg.jpg';

type Phase = 'sculpture' | 'interpreting' | 'analyzed';

export function MakeScreen({ go }: { go: Go }) {
  const [phase, setPhase] = useState<Phase>('sculpture');

  useEffect(() => {
    const t1 = TIMING.makePanel;
    const t2 = t1 + TIMING.makeAnalyzed;
    const t3 = t2 + TIMING.makeResult;
    const timers = [
      window.setTimeout(() => setPhase('interpreting'), t1),
      window.setTimeout(() => setPhase('analyzed'), t2),
      window.setTimeout(() => go('result'), t3),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [go]);

  return (
    <section className="screen make" data-phase={phase} aria-labelledby="make-title" aria-busy={phase !== 'analyzed'}>
      <div className="scene scene--dim" aria-hidden="true">
        <img className="layer-fill" src={makeBg} alt="" />
        <img className="layer-fill make__result-bg" src={resultBg} alt="" />
      </div>

      <h1 id="make-title" className="visually-hidden" tabIndex={-1} data-screen-title>
        향 제작
      </h1>

      <div className="glass-panel make__panel" role="status">
        <p className="text-display make__headline">
          당신의 기억을 향기로
          <br />
          해석하고 있어요.
        </p>
        <p className="text-label">사진의 색감 · 당신의 감정 데이터를 연결 중입니다.</p>
        <img className="make__loading" src={loading} alt="" />
      </div>

      <p className="analyzed-pill" role="status">
        {phase === 'analyzed' ? '분석 완료!' : ''}
      </p>
    </section>
  );
}
