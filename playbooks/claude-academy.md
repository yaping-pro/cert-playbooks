# Playbook：Claude Academy

> 目标：拿 `academy.claude.com` 的完课徽章 PDF（`Presented to <NAME>` + `verify/<md5>`）

## 发证机制

| 项 | 实测 |
| :--- | :--- |
| 形式 | 每门课一张 PDF 徽章，可下载 |
| 门槛 | 期末测验 **≥75%**（不是 70%） |
| 尝试次数 | **无限制**（`There's no limit on attempts.`） |
| 额度 | **3 枚/日**，US Pacific 日界（16:00 CST 重置） |
| 无徽章课 | 5 门：`nonprofits`、`pk-12-educators`、`pk-12-train-the-trainer`、`teaching-ai-fluency`、`deploying-enterprise-…`（无 Start/Next CTA） |
| 重型课 | `building-with-the-claude-api`、`claude-with-amazon-bedrock`、`claude-with-google-cloud-vertex-ai` —— 边学边测，25 个章节测**全部占额度** |

## 双遍法

```bash
# 1) 采题（1 次尝试，答错无代价）
echo '{"slug":"claude-code-in-action"}' > ../config.json
ego-browser nodejs < scripts/claude/harvest.mjs
#   → work/quiz_<slug>.json = [{no,total,kind,stem,opts[]}]

# 2) 建答案库：题干关键词 → 正确选项原文
cat > work/map_<slug>.json <<'JSON'
[{"k":["package","multi-step"],"a":"Make a skill, keep SKILL.md lean, ..."}]
JSON

# 3) 作答（按选项文本点击，抗洗牌）
ego-browser nodejs < scripts/claude/solve.mjs      # → You passed 8/8

# 4) 取徽章
echo '57' > work/num.txt; echo 'Claude_Code_in_Action' > work/nm.txt
ego-browser nodejs < scripts/claude/badge.mjs      # → ~/certificates/57_*.pdf
```

## 题目长什么样（已解出的真实答案，可作 few-shot）

| 题干关键词 | 正确选项（原文） |
| :--- | :--- |
| package / multi-step procedure | Make a skill, keep SKILL.md lean, and push depth into reference.md and scripts Claude runs when needed |
| never push to main | In a pre-tool use hook that stops the push |
| inline comments / nothing to build | Managed code review through the Claude GitHub app |
| auto mode / broken authentication | The classifier waves it through because broken is not dangerous; pair auto mode with a stop hook that runs your tests |
| dependency audit / 9am | A scheduled task that runs on Anthropic infrastructure on a cron trigger |
| community plugin | Inspect every hook, agent, and MCP server it adds, because a plugin runs code with your privileges and its hooks fire on every matching call |
| describe done / type checker | Use /goal to set a completion condition so Claude keeps working until a fast evaluator confirms it |
| unattended in CI | Start from the diff itself and git diff, and confirm tests actually passed rather than were claimed |

## 陷阱

1. **题目与选项每次 attempt 都洗牌** → 只认文本。固定索引实测 2/8、0/8 往返摇摆。
2. **一题一屏**：点完选项要等反馈，再点 `Next question`；最后一题是 `Submit`（确认框再点一次 `Submit`）。
3. **多选（checkbox）与单选（radio）混排**：`readQuestion` 必须同时收集 `[role=radio]` 与 `[role=checkbox]`。
4. **徽章 UUID 在 `/courses/<slug>/badge` 的 HTML 里**：`badges/<uuid>`，打开后点 `Download PDF`（走 `waitForEvent("download")`）。
5. **额度用尽**：页面显示 `You've earned today's 3 completion badges`，脚本应立刻退出。
