// CS50 证书获取：检查 Generate 按钮 → 取 UUID → 下载 PDF
// 用法： ego-browser nodejs < scripts/cs50/cert.mjs
// 前置： 已登录 cs50.me；config.json 里 slug = 课程路径（如 cs50x / cs50python / sql）
const fs = await import("node:fs");
const path = await import("node:path");

const REPO = process.cwd(); // 在仓库根目录运行
const CFG = JSON.parse(fs.readFileSync(REPO + "/config.json", "utf8"));
const WORK = path.resolve(REPO, CFG.workDir || "work");
fs.mkdirSync(WORK, { recursive: true });
const LOG = `${WORK}/cs50_cert.log`;
const L = (...a) => { const s = a.join(" "); fs.appendFileSync(LOG, s + "\n"); console.log(s); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const OUT = path.resolve(REPO, CFG.outDir || "certificates");
const NUM = CFG.outNum;
const NAME = CFG.outName;

let task;
try { task = await useTaskSpace(CFG.space); } catch { task = await createTaskSpace(CFG.space); }
const p = task.page("p1");

await p.goto(`https://cs50.me/${CFG.slug}`);
await wait(6000);

// 关键：必须勾「I have inputted my name exactly…」，Generate 才会解锁
const state = await p.evaluate(() => {
  const box = [...document.querySelectorAll('input[type=checkbox]')].find((b) =>
    /inputted my name/i.test(b.parentElement?.innerText || ""));
  const btn = [...document.querySelectorAll("button")].find((b) => /generate certificate/i.test(b.innerText));
  const html = document.documentElement.innerHTML;
  const uuids = [...new Set(html.match(/certificates\/[0-9a-f-]{36}/gi) || [])];
  return { hasX: !!box, boxDisabled: box ? box.disabled : null, btnDisabled: btn ? btn.disabled : null, uuids };
});
L("STATE", JSON.stringify(state));

if (state.hasX && state.boxDisabled === false) {
  await p.click('input[type=checkbox]');
  await wait(1200);
  await p.click('button:has-text("Generate Certificate")');
  await wait(8000);
  L("GENERATED");
}

const after = await p.evaluate(() => [...new Set(document.documentElement.innerHTML.match(/certificates\/[0-9a-f-]{36}/gi) || [])]);
const latest = after[after.length - 1];
if (!latest) { L("STILL_DISABLED — 等 CS50 教务复核"); process.exit(0); }

const uuid = latest.split("/").pop();
const url = `https://cs50.harvard.edu/certificates/${uuid}.pdf?size=letter`;
L("URL", url);

const [dl] = await Promise.all([
  p.waitForEvent("download", { timeout: 60000 }).catch(() => null),
  p.goto(url),
]).catch(() => [null]);

const out = `${OUT}/${NUM}_${NAME}.pdf`;
if (dl && dl.saveAs) {
  await dl.saveAs(out);
  L("SAVED", out, fs.statSync(out).size);
} else {
  L("NO_DOWNLOAD — 用 curl 兜底:", `curl -sL "${url}" -o "${out}"`);
}
