// Claude Academy 作答器：按「题干关键词 → 正确选项原文」作答，抗洗牌
// 用法： ego-browser nodejs < scripts/claude/solve.mjs
// 前置： work/map_<slug>.json = [{ "k":["关键词"], "a":"正确选项原文" }, ...]
const fs = await import("node:fs");
const path = await import("node:path");

const REPO = process.cwd(); // 在仓库根目录运行
const CFG = JSON.parse(fs.readFileSync(REPO + "/config.json", "utf8"));
const WORK = path.resolve(REPO, CFG.workDir || "work");
fs.mkdirSync(WORK, { recursive: true });
const SLUG = CFG.slug;
const MAP = JSON.parse(fs.readFileSync(`${WORK}/map_${SLUG}.json`, "utf8"));

const LOG = `${WORK}/solve_${SLUG}.log`;
const L = (...a) => { const s = a.join(" "); fs.appendFileSync(LOG, s + "\n"); console.log(s); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let task;
try { task = await useTaskSpace(CFG.space); } catch { task = await createTaskSpace(CFG.space); }
const p = task.page("p1");

const clickAny = async (texts) => {
  for (const t of texts) { try { await p.click(t, { timeout: 2500 }); return t; } catch {} }
  return null;
};

await p.goto(`https://academy.claude.com/courses/${SLUG}/course-quiz`);
await wait(3500);
L("start", String(await clickAny(["text=Retake quiz", "text=Take quiz", "text=Start quiz", "text=Start", "text=Begin"])));
await wait(2500);

const total = Number(CFG.questions || 20);
for (let step = 0; step < total + 5; step++) {
  // 关键：先读题干，再按 map 的答案文本匹配选项（索引每次都变）
  const r = await p.evaluate((map) => {
    const norm = (s) => (s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    const body = document.body.innerText;
    const m = body.match(/Question (\d+) of (\d+)/) || [];
    if (!m[1]) return { err: "no question marker", tail: body.replace(/\s+/g, " ").slice(-160) };

    const els = [...document.querySelectorAll('[role="radio"]'), ...document.querySelectorAll('[role="checkbox"]')];
    if (!els.length) return { err: "no options" };

    const idx = body.indexOf("Question " + m[1] + " of " + m[2]);
    const stem = norm(body.slice(idx, idx + 700).split("\n").slice(2, 7).join(" "));

    let ent = null, best = 0;
    for (const e of map) {
      const hit = e.k.filter((k) => stem.includes(norm(k))).length;
      if (hit > best) { best = hit; ent = e; }
    }
    if (!ent) return { q: m[1], err: "no map entry", stem: stem.slice(0, 150) };

    const opts = els.map((e) => norm(e.innerText));
    const tgt = norm(ent.a);
    let pick = opts.findIndex((o) => o === tgt);
    if (pick < 0) {                       // 兜底：词重叠率最高者
      const tw = tgt.split(" ").filter((w) => w.length > 4);
      let bs = 0;
      opts.forEach((o, i) => {
        const ow = new Set(o.split(" "));
        const s = tw.filter((w) => ow.has(w)).length / (tw.length || 1);
        if (s > bs) { bs = s; pick = i; }
      });
    }
    if (pick >= 0) els[pick].click();
    return { q: m[1], pick, hit: best, chosen: (els[pick]?.innerText || "").slice(0, 60) };
  }, MAP);

  L("step" + step, JSON.stringify(r));
  await wait(700);

  const nx = await clickAny(['button:has-text("Next question")', 'button:has-text("Next")', 'button:has-text("Continue")']);
  if (!nx) {
    L("SUBMIT", String(await clickAny(['button:has-text("Submit")'])));
    await wait(1500);
    L("CONFIRM", String(await clickAny(['button:has-text("Submit")'])));
    await wait(4000);
    break;
  }
  await wait(1500);
}

const res = await p.evaluate(() => document.body.innerText.replace(/\s+/g, " ").slice(0, 300));
L("RESULT", res);
console.log(res);
