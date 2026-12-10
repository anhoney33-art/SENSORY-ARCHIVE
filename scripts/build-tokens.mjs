// Figma Variables(JSON) → CSS Variables + TS 토큰 이름 타입
// 사용: node scripts/build-tokens.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const src = JSON.parse(readFileSync(new URL('../tokens/figma-variables.json', import.meta.url), 'utf8'));

// Atomic 이름 → CSS 변수명 (--ref- 접두사: 컴포넌트에서 직접 쓰지 않는 원시값)
const refName = (name) => '--ref-' + name.replace(/[\/_]/g, '-');
// Semantic 이름 → Figma에 등록한 WEB 코드 이름 그대로
const semName = (web) => web.replace(/^var\((--[^)]+)\)$/, '$1');

const FONT_WEIGHT = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };

function atomicValue(t) {
  const group = t.name.split('/')[0];
  if (t.type === 'COLOR') {
    const { r, g, b, a } = t.value;
    return a === 1 ? `rgb(${r} ${g} ${b})` : `rgb(${r} ${g} ${b} / ${a})`;
  }
  if (t.type === 'STRING') {
    if (t.name.startsWith('font/weight/')) {
      const w = FONT_WEIGHT[t.value];
      if (w === undefined) throw new Error(`알 수 없는 굵기: ${t.value}`);
      return String(w);
    }
    if (t.name.startsWith('font/family/')) return `"${t.value}", sans-serif`;
    return `"${t.value}"`;
  }
  // FLOAT
  if (group === 'opacity') return `${t.value}%`;
  return `${Number(t.value.toFixed(2))}px`;
}

const atomicByName = new Map(src.atomic.map((t) => [t.name, t]));
const lines = [];
lines.push('/* 자동 생성 파일 — 직접 수정하지 마세요. 원본: tokens/figma-variables.json */');
lines.push(`/* ${src.source} */`);
lines.push('');
lines.push(':root {');
lines.push('  /* Atomic (원시값) — 컴포넌트에서 직접 참조 금지 */');
for (const t of src.atomic) lines.push(`  ${refName(t.name)}: ${atomicValue(t)};`);
lines.push('');
lines.push('  /* Semantic (역할) — 컴포넌트는 이것만 참조 */');
for (const s of src.semantic) {
  if (!atomicByName.has(s.alias)) throw new Error(`Alias 대상 없음: ${s.name} → ${s.alias}`);
  lines.push(`  ${semName(s.web)}: var(${refName(s.alias)});`);
}
lines.push('}');
lines.push('');
writeFileSync(new URL('../src/tokens/tokens.css', import.meta.url), lines.join('\n'));

const names = src.semantic.map((s) => `  | '${semName(s.web)}'`).join('\n');
writeFileSync(
  new URL('../src/tokens/tokens.ts', import.meta.url),
  `// 자동 생성 파일 — 직접 수정하지 마세요.\nexport type SemanticToken =\n${names};\n\nexport const token = (name: SemanticToken) => \`var(\${name})\` as const;\n`
);

console.log(`tokens.css: Atomic ${src.atomic.length} · Semantic ${src.semantic.length}`);
