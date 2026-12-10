import { createRoot } from 'react-dom/client';
import { Button } from '../src';
import './result.css';

/** 감각 변환 결과 화면 — 11인치 iPad Pro 가로(1210×834) 기준 */

type Note = { name: string; ingredients: string; description: string };

const scent = {
  title: '고양이와의 포근한 작업',
  name: '포근한 오후의 숨결',
  mood: '따뜻한',
  interpretation: '따뜻한 햇살, 고양이의 체온, 잔잔한 키보드 소리를 담았어요.',
  notes: [
    { name: '탑 노트', ingredients: '베르가못, 화이트 티', description: '작업을 시작하는 산뜻한 첫 숨' },
    { name: '미들 노트', ingredients: '캐모마일, 코튼', description: '품에 안긴 고양이의 부드러운 온기' },
    { name: '베이스 노트', ingredients: '캐시미어 우드, 머스크', description: '잠든 뒤에도 오래 남는 포근함' },
  ] as Note[],
};

function ScentResult() {
  return (
    <main className="sr-screen">
      <img
        className="sr-result-image"
        src="assets/result-scent.jpg"
        alt="AI가 기억을 해석해 만든 향의 이미지 — 빛을 머금은 유리 조각"
      />

      <section className="sr-sheet" aria-labelledby="sr-title">
        <header className="sr-header">
          <h1 id="sr-title" className="sr-title">{scent.title}</h1>
          <p className="sr-body">AI가 당신의 기억을 향기로 해석했어요.</p>
        </header>

        <section className="sr-section" aria-labelledby="sr-ai">
          <h2 id="sr-ai" className="sr-label">AI가 해석한 향기</h2>
          <p className="sr-body">{scent.name}</p>
          <p className="sr-mood sr-label">
            <span className="sr-mood-dot" aria-hidden="true" />
            {scent.mood}
          </p>
          <p className="sr-body">{scent.interpretation}</p>
        </section>

        <section className="sr-section" aria-labelledby="sr-notes">
          <h2 id="sr-notes" className="sr-label">향의 구성</h2>
          <dl className="sr-notes">
            {scent.notes.map((note) => (
              <div key={note.name} className="sr-note">
                <dt className="sr-label">{note.name}</dt>
                <dd className="sr-body">
                  {note.ingredients} — {note.description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Button size="L" label="이 향 저장하기" className="layout-fill" onClick={() => {}} />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<ScentResult />);
