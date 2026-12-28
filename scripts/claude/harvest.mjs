// Claude Academy 采题器：每题点任意选项，把 {题干, 全部选项} 落盘
// 用法： ego-browser nodejs < scripts/claude/harvest.mjs
// 前置： 同目录 config.json（见 config.example.json），slug = 课程 slug
const fs = await import("node:fs");
const path = await import("node:path");

const REPO = process.cwd(); // 在仓库根目录运行
const CFG = JSON.parse(fs.readFileSync(REPO + "/config.json", "utf8"));
const WORK = path.resolve(REPO, CFG.workDir || "work");
fs.mkdirSync(WORK, { recursive: true });

const SLUG = CFG.slug;
const LOG = `${WORK}/harvest_${SLUG}.log`;
const L = (...a) => { const s = a.join(" "); fs.appendFileSync(LOG, s + "\n"); console.log(s); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let task;
try { task = await useTaskSpace(CFG.space); } catch { task = await createTaskSpace(CFG.space); }
const p = task.page("p1");

const clickAny = async (texts) => {
  for (const t of texts) { try { await p.click(t, { timeout: 2500 }); return t; } catch {} }
  return null;
};

// 读取当前题：题干 = 「Question N of M」之后的正文，直到第一个选项
const readQ = () => p.evaluate(() => {
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
  const body = document.body.innerText;
  const radios = [...document.querySelectorAll('[role="radio"]')];
  const boxes = [...document.querySelectorAll('[role="checkbox"],input[type=checkbox]')];
  const els = radios.length ? radios : boxes;
  if (!els.length) return null;
  const opts = els.map((e) => norm(e.innerText));
  const m = body.match(/Question (\d+) of (\d+)/) || [];
  let stem = "";
  const idx = m[1] ? body.indexOf("Question " + m[1] + " of " + m[2]) : -1;
  if (idx >= 0) {
    const seg = body.slice(idx).split("\n").map(norm).filter(Boolean).slice(2);
    for (const line of seg) {
      if (opts.some((o) => o && line.startsWith(o.slice(0, 20)))) break;
      if (/answered$/.test(line) || /^Attempt/.test(line)) continue;
      stem += (stem ? " " : "") + line;
      if (stem.length > 300) break;
    }
  }
  return { no: m[1] || "?", total: m[2] || "?", kind: radios.length ? "radio" : "checkbox", stem, opts };
});

await p.goto(`https://academy.claude.com/courses/${SLUG}/course-quiz`);
await wait(3500);

// 上一轮可能停在 Submit 确认框
await clickAny(['button:has-text("Submit")']); await wait(3000);
L("start", String(await clickAny(["text=Retake quiz", "text=Take quiz", "text=Start quiz", "text=Start", "text=Begin"])));
await wait(2500);

const all = [];
for (let s = 0; s < 30; s++) {
  const cur = await readQ();
  if (!cur) { L("NO_Q", s); break; }
  if (!all.find((x) => x.stem === cur.stem)) all.push(cur);
  L(`Q${cur.no}`, `kind=${cur.kind}`, `stem=${cur.stem.slice(0, 120)}`);
  await p.evaluate(() => { const r = document.querySelectorAll('[role="radio"],[role="checkbox"]'); if (r[0]) r[0].click(); });
  await wait(600);
  const nx = await clickAny(['button:has-text("Next question")', 'button:has-text("Next")', 'button:has-text("Continue")']);
  if (!nx) {
    const sub = await clickAny(['button:has-text("Submit")', 'button:has-text("See results")', 'button:has-text("Finish")']);
    L("SUBMIT", String(sub));
    if (sub) { await wait(1500); L("CONFIRM", String(await clickAny(['button:has-text("Submit")']))); await wait(3500); }
    break;
  }
  await wait(1500);
}

const out = `${WORK}/quiz_${SLUG}.json`;
fs.writeFileSync(out, JSON.stringify(all, null, 1));
L("HARVESTED", all.length, "->", out);
console.log(JSON.stringify(all, null, 1).slice(0, 6000));
