# Playbook：UC Berkeley Agentic AI MOOC

> 目标：`agenticai-learning.org` 完课证书（邮件发 PDF）。2026-12-26 实测**新一期未开**，本文件是待命方案 + 自动化拆分。

## 发证机制（F25 实测）

| 项 | 实测 |
| :--- | :--- |
| 形式 | 完课证书，**邮件发 PDF**（无公网 UUID 核验页），次年春发 |
| 追踪键 | **全程同一个 email**，官方按邮箱核对全部进度 |
| 截止 | F25 = 2026-01-31 23:59 PT（**已过**） |
| 份数 | 每人只能一张（Honorary 不计） |

### 四个层级

| 层级 | 条件 |
| :--- | :--- |
| Trailblazer | 12 讲测验全做完 + Learning & Sharing 作业判 P |
| Mastery | 上面全部 + 提交 AgentX-AgentBeats 项目 |
| Legendary | 上面全部 + 比赛获奖或入围 |
| Honorary | Discord 里最热心（staff 提名） |

### 现状（2026-12-26 实测）

| 探测 | 结果 |
| :--- | :--- |
| `agenticai-learning.org/` | 302 → `/f25`（仍是 2025 秋季届） |
| 期次页面 | 探针滚动检查当前年份到未来两年内的 `spYY`、`fYY`；2026 年范围内六个路径均为 **404** |
| Quiz 1 表单 | 跳 `closedform`：`no longer accepting responses` |
| Certificate Declaration 表单 | 同上，已关闭 |

结论：**窗口已关，等新一期**。别在旧表单上空跑。

探针：`bash scripts/watch/new-cycle.sh`（只读探测，不提交；每次检查当前年份及未来两年的 `spYY`、`fYY`，列出全部检查结果；状态写 `work/watch_state.json`，新开窗时打印 `ALERT` 并报告触发路径）。旧 F25 quiz/declaration 表单状态仅供参考，不会覆盖新期次页面判定。

## 自动化拆分

| 环节 | 能否自动化 | 做法 |
| :--- | :--- | :--- |
| Signup Form + Discord | 人工一次 | 全程同一邮箱报名 |
| 12 讲测验 | **可以** | 每讲一个 Google Form，5 题单选，**按完成度计分**（不判对错） |
| Learning & Sharing | **半自动** | 起草 LinkedIn 长文，或 X thread（≥ 5 条）+ 1 张自制信息图 + 30–90s 视频脚本；**发布必须你本人在自己账号** |
| 证书声明表单 | 可以 | Google Form 自动填，同一邮箱 |
| 归档 | 可以 | 证书邮件 PDF 存 `~/certificates` |

关键：测验只按**完成度**给分（官方原文 graded on completion），12 个表单都提交成功即可，没有答对率门槛。Learning & Sharing 是 **P/NP 人工评审**，机器只能保证要素齐全（平台 + MOOC 链接 + `#AgenticAIMOOC` + `#AgentBeats`），质量得靠内容。

## 新一期开启后的执行顺序

```bash
# 0) 判定窗口：检查当前年份及未来两年的 spYY/fYY；任一页面返回 200 即打印 ALERT
bash scripts/watch/new-cycle.sh
#    输出会列出已检查路径和触发路径；旧 F25 quiz/declaration 状态仅作参考

# 1) 报名（人工）：Signup Form + 进 Discord，全程用同一邮箱

# 2) 采题：每讲一个 Google Form → work/quiz_<lecture>.json
#    复用 scripts/claude/harvest.mjs 的思路：题干 + [role=radio] 选项

# 3) 建答案库：answers/map_<lecture>.json（k = 题干关键词，a = 选项原文）

# 4) 提交：逐讲点选 → Submit；判据是该讲确认邮件 "Your response has been recorded"

# 5) 学习分享：起草 → 你审核 → 你发布

# 6) 证书声明表：同邮箱提交

# 7) 归档：证书邮件 PDF → 编号入库，核对姓名
```

## 陷阱

1. **旧表单全 closed**：`viewform` 会 302 到 `closedform`，脚本先判 HTTP 路径，别对着关闭的表单点。
2. **同一邮箱**：换邮箱等于进度归零，官方按邮箱拼进度。
3. **Google 登录态**：Forms 需登录 Google，ego-browser 里先确认已登录再跑。
4. **只能一张证**：多层级只发一张，别重复刷。
5. **分享帖要能公网打开**：LinkedIn / X / Instagram / TikTok 任选，缺链接或缺 hashtag 会被判 NP。
6. **按完成度也要照讲义答**：这是你自己的学习凭证，别乱填。
