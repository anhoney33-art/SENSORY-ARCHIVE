// CSS/TSX에 헥사 코드, 숫자+단위 값, Atomic(--ref-) 참조가 직접 들어갔는지 검사
// - src/components: 규칙 위반이면 실패 (종료 코드 1)
// - app/: 경고만 출력하고 실패로 치지 않음 (06 결정 D1). `--app-*` 정의 줄과 50%·100% 비율은 제외 (08 S1)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// .pathname은 Windows에서 '/C:/…'가 되어 폴더를 못 찾으므로 fileURLToPath로 바꿈
const PROJECT = fileURLToPath(new URL('../', import.meta.url));
const TARGETS = [
  { dir: 'src/components', strict: true },
  { dir: 'app', strict: false, skip: ['dist', 'assets'] },
];

function collect(root, skip = []) {
  const files = [];
  (function walk(d) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) { if (!skip.includes(f)) walk(p); }
      else if (/\.(css|tsx?)$/.test(f) && !/\.d\.ts$/.test(f)) files.push(p);
    }
  })(root);
  return files;
}

const rules = [
  { name: '헥사 코드', re: /#[0-9a-fA-F]{3,8}\b/ },
  { name: 'rgb/hsl 직접 값', re: /\b(rgb|rgba|hsl|hsla)\(/ },
  // 끝을 \b로 두면 `%` 뒤에 글자가 와야만 걸려 `42%,`·`50%;`를 놓쳤음 (09 발견, 11 수정).
  // 단위 뒤에 글자·하이픈이 오지 않는지로 끝을 판단하고, `-4px` 같은 음수 값도 잡음
  { name: '숫자+단위 직접 값', re: /(?<![\w-])-?\d*\.?\d+(px|rem|em|%|vh|vw)(?![\w-])/ },
  { name: 'Atomic 직접 참조', re: /--ref-/ },
];

// 예외
// - 50%·100% (모든 대상, 11에서 src/components로 넓힘): 가운데 맞춤·꽉 채우기 같은 배치 비율이라 디자인 값이 아님
// - `--app-*` 정의 줄 (app/만, 08 계획 S1): 토큰이 될 수 없는 값(프레임 좌표·전환 시간)을 한곳에 모은 자리
const APP_DEF = /^\s*--app-[\w-]+\s*:/;
const LAYOUT_RATIO = /(?<![\w.-])-?(50|100)%(?![\w-])/g;

function scan(files, strict) {
  const found = [];
  for (const f of files) {
    let inComment = false; // 여러 줄 주석 /* … */ 안의 설명 숫자는 검사하지 않음
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      let code = line;
      if (inComment) {
        const end = code.indexOf('*/');
        if (end < 0) return;
        code = code.slice(end + 2);
        inComment = false;
      }
      code = code.replace(/\/\*.*?\*\//g, '');
      const open = code.indexOf('/*');
      if (open >= 0) { code = code.slice(0, open); inComment = true; }
      code = code.replace(/(^|[^:])\/\/.*$/, '$1');
      if (!strict && APP_DEF.test(code)) return;
      code = code.replace(LAYOUT_RATIO, '');
      for (const r of rules) if (r.re.test(code)) found.push(`${relative(PROJECT, f)}:${i + 1} [${r.name}] ${line.trim()}`);
    });
  }
  return found;
}

let errors = 0;
for (const t of TARGETS) {
  const files = collect(join(PROJECT, t.dir), t.skip);
  const found = scan(files, t.strict);
  const label = t.strict ? '문제' : '경고';
  for (const line of found) console.log(`${label}: ${line}`);
  if (t.strict) {
    errors += found.length;
    console.log(found.length ? `${t.dir}: 문제 ${found.length}건` : `${t.dir}: 검사 통과 (${files.length}개 파일)`);
  } else {
    console.log(`${t.dir}: 경고 ${found.length}건 (${files.length}개 파일, 실패로 치지 않음)`);
  }
}
process.exit(errors ? 1 : 0);
