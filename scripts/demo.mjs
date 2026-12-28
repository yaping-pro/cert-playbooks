// 30 秒离线 demo：用合成题干 + 真实答案库演示「按文本匹配，而非按索引」
// 不依赖浏览器、账号或网络。运行： node scripts/demo.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAP = JSON.parse(fs.readFileSync(path.join(REPO, "answers/map_claude-code-in-action.json"), "utf8"));

const norm = (s) => (s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

function matchAnswer(stem, options, map) {
  const s = norm(stem);
  let best = null;
  let score = 0;
  for (const e of map) {
    const hit = e.k.filter((k) => s.includes(norm(k))).length;
    if (hit > score) {
      score = hit;
      best = e;
    }
  }
  if (!best) return -1;

  const target = norm(best.a);
  const opts = options.map(norm);
  let pick = opts.indexOf(target);
  if (pick >= 0) return pick;

  // 兜底：与正确答案文本的词重叠率最高者
  const tw = target.split(" ").filter((w) => w.length > 4);
  let bestSim = 0;
  opts.forEach((o, i) => {
    const ow = new Set(o.split(" "));
    const sim = tw.filter((w) => ow.has(w)).length / (tw.length || 1);
    if (sim > bestSim) {
      bestSim = sim;
      pick = i;
    }
  });
  return pick;
}

const fixtures = [
  {
    stem: "You need to package a multi-step procedure as a skill. What should you do?",
    correct: MAP[0].a,
    options: [MAP[0].a, MAP[1].a, MAP[2].a, MAP[3].a],
  },
  {
    stem: "Where should a rule that says never push to main on a protected branch live?",
    correct: MAP[1].a,
    options: [MAP[1].a, MAP[0].a, MAP[4].a, MAP[6].a],
  },
  {
    stem: "Which mechanism runs a dependency audit at 9am on a cron schedule?",
    correct: MAP[4].a,
    options: [MAP[4].a, MAP[5].a, MAP[7].a, MAP[2].a],
  },
];

for (const fx of fixtures) {
  if (!fx.options.includes(fx.correct)) throw new Error(`fixture missing correct option: ${fx.stem}`);
}

let passed = 0;
const total = fixtures.length;

for (const round of [1, 2]) {
  console.log(`Round ${round}${round === 2 ? " (options rotated)" : ""}:`);
  fixtures.forEach((fx, i) => {
    const rotateBy = round === 2 ? (i + 1) % fx.options.length : 0;
    const options = rotateBy ? fx.options.slice(rotateBy).concat(fx.options.slice(0, rotateBy)) : fx.options;
    const pick = matchAnswer(fx.stem, options, MAP);
    const ok = pick >= 0 && options[pick] === fx.correct;
    if (ok) passed += 1;
    const correctIndex = options.indexOf(fx.correct);
    console.log(`  ${ok ? "PASS" : "FAIL"}  q${i + 1}  correct option at index ${correctIndex}`);
  });
}

console.log(`\n${passed}/${total * 2} checks passed; text matching is order-independent. No browser or credentials needed.`);
if (passed !== total * 2) process.exitCode = 1;
