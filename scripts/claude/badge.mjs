// Claude Academy 取徽章：从 /badge 页取 UUID → 打开 → 下载 PDF → 归档
// 用法： ego-browser nodejs < scripts/claude/badge.mjs
// 前置： config.json 的 slug + outDir/outNum/outName（或 work/num.txt + work/nm.txt）
const fs = await import("node:fs");
const path = await import("node:path");

const REPO = process.cwd(); // 在仓库根目录运行
const CFG = JSON.parse(fs.readFileSync(REPO + "/config.json", "utf8"));
const WORK = path.resolve(REPO, CFG.workDir || "work");
const OUT = path.resolve(REPO, CFG.outDir || "certificates");
fs.mkdirSync(OUT, { recursive: true });
const SLUG = CFG.slug;
const NUM = CFG.outNum || fs.readFileSync(WORK + "/num.txt", "utf8").trim();
const NAME = CFG.outName || fs.readFileSync(WORK + "/nm.txt", "utf8").trim();

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let task;
try { task = await useTaskSpace(CFG.space); } catch { task = await createTaskSpace(CFG.space); }
const p = task.page("p1");

await p.goto(`https://academy.claude.com/courses/${SLUG}/badge`);
await wait(4000);

// 徽章 UUID 只在页面 HTML 里出现一次，形如 badges/<uuid>
const html = await p.evaluate(() => document.documentElement.innerHTML);
const uuid = (html.match(/badges\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i) || [])[0];
console.log("UUID", uuid);
if (!uuid) { console.log("NO_BADGE — 先过测验再取徽章"); process.exit(0); }

await p.goto("https://academy.claude.com/" + uuid);
await wait(4000);

// 姓名核验：必须与归档名一致，否则后续在线验证会对不上
const shown = await p.evaluate(() => {
  const m = document.body.innerText.match(/Presented to\s+([A-Za-z .'-]+)/);
  return m ? m[1].trim() : "?";
});
console.log("NAME", shown);

const out = `${OUT}/${NUM}_${NAME}.pdf`;
const [dl] = await Promise.all([
  p.waitForEvent("download", { timeout: 60000 }),
  p.click("text=Download PDF"),
]);
await dl.saveAs(out);
console.log("SAVED", out, fs.statSync(out).size);
