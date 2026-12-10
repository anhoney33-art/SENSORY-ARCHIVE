import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/tokens/tokens.css';
import './app.css';
import { EMOTION_MOODS } from '../src';
import type { EmotionMood } from '../src';
import { isScreen, ORIENTATION_NOTICE } from './data';
import type { Screen } from './data';
import { StartScreen } from './screens/StartScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { MakeScreen } from './screens/MakeScreen';
import { ResultScreen } from './screens/ResultScreen';
import { RequestScreen } from './screens/RequestScreen';
import { BrowseScreen } from './screens/BrowseScreen';
import { GalleryScreen } from './screens/GalleryScreen';

/** Figma 기준 프레임 — 11인치 iPad Pro 가로 */
const STAGE = { width: 1210, height: 834 };

const readHash = (): Screen => {
  const h = window.location.hash.replace(/^#/, '');
  return isScreen(h) ? h : 'start';
};

/** 1210×834 무대를 창 크기에 맞춰 비율 유지로 키우거나 줄입니다 (02 계획 3-C). */
function useStageScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return scale;
}

/**
 * 고른 감정만 탭 안에 기억해 #result 새로고침 뒤에도 유지 (08 계획 S3).
 * 이름·연락처·주소 같은 신청 입력값은 공용 기기라 저장하지 않습니다.
 * 저장소를 쓸 수 없는 브라우저에서는 조용히 지금처럼 동작합니다.
 */
const MOOD_KEY = 'gamgak.mood';
const readMood = (): EmotionMood | null => {
  try {
    const v = window.sessionStorage.getItem(MOOD_KEY);
    return (EMOTION_MOODS as readonly string[]).includes(v ?? '') ? (v as EmotionMood) : null;
  } catch {
    return null;
  }
};
const writeMood = (mood: EmotionMood | null) => {
  try {
    if (mood) window.sessionStorage.setItem(MOOD_KEY, mood);
    else window.sessionStorage.removeItem(MOOD_KEY);
  } catch {
    /* 저장소를 막은 브라우저 — 저장 없이 진행 */
  }
};

export type Go = (screen: Screen) => void;

function App() {
  const [screen, setScreen] = useState<Screen>(readHash);
  const [mood, setMood] = useState<EmotionMood | null>(readMood);
  /** 신청 완료 후 처음으로 돌아갈 때 화면 상태를 모두 버리기 위한 값 */
  const [run, setRun] = useState(0);
  const scale = useStageScale();

  useEffect(() => writeMood(mood), [mood]);

  // 주소(#start 등)와 화면을 맞춤 — 새로고침·뒤로가기 지원 (02 계획 3-B)
  useEffect(() => {
    const onHash = () => setScreen(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go: Go = useCallback((next) => {
    if (window.location.hash !== `#${next}`) window.location.hash = next;
    setScreen(next);
  }, []);

  // 화면이 바뀌면 포커스를 새 화면 제목으로 옮겨 낭독기가 바뀐 화면을 읽게 함
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('[data-screen-title]');
    el?.focus({ preventScroll: true });
  }, [screen, run]);

  /** Figma: 신청 완료 → 모든 변수 초기화 → 시작 */
  const resetAll = useCallback(() => {
    setMood(null);
    setRun((r) => r + 1);
    go('start');
  }, [go]);

  const stageStyle = { '--app-stage-scale': scale } as CSSProperties;

  return (
    <div className="app-viewport">
      <div className="app-stage" style={stageStyle}>
        <div className="app-screen" key={`${screen}-${run}`} data-screen={screen}>
          {screen === 'start' && <StartScreen go={go} />}
          {screen === 'register' && <RegisterScreen go={go} mood={mood} onMoodChange={setMood} />}
          {screen === 'make' && <MakeScreen go={go} />}
          {screen === 'result' && <ResultScreen go={go} mood={mood ?? 'warm'} />}
          {screen === 'request' && <RequestScreen onDone={resetAll} />}
          {screen === 'browse' && <BrowseScreen go={go} />}
          {screen === 'gallery' && <GalleryScreen go={go} />}
        </div>
      </div>
      {/* 세로 화면에서만 CSS로 보임 (08 계획 S2) */}
      <div className="app-orientation">
        <p className="app-orientation__panel text-title">{ORIENTATION_NOTICE}</p>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
