# 免费证书自动化流水线 Playbook 集

**网上大多数「免费证书清单」都不准确。本仓库逐平台实测：哪些课程真的会发可下载、可公开核验的凭证 —— 并给出能复现这条流水线的可运行脚本。**

[English](README.md) · [Playbooks](playbooks/) · [答案库](answers/) · [核心原则](docs/00-principles.md) · [定时调度](docs/02-scheduling.md)

[![markdown-lint](https://github.com/yaping-pro/cert-playbooks/actions/workflows/markdown-lint.yml/badge.svg)](https://github.com/yaping-pro/cert-playbooks/actions/workflows/markdown-lint.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 为什么有这个仓库

证书只有在签发方真的签发时才算数。本仓库逐平台核对：哪些课会发**可下载、可公开核验**的凭证，哪些只是在后台留一条「学习记录」。

- 有的发带公开 UUID 的 PDF（`cs50.harvard.edu/certificates/<uuid>`）；
- 有的发区块链锚定徽章（Accredible / Credly）；
- 有的**什么都没有** —— 只在产品后台留一条「学习记录」。

第三类代价最高：它在下载之前看起来和真证书完全一样。本仓库里每一条「排除」结论都附了实测的 HTTP 状态码或 DOM 片段，而不是主观判断。

当前台账：**维护者已收取 73 张证书**，**9 个平台凭证据排除**，**3 门待定**。

## 它和别的清单有什么不同

| 项目 | 核心受众 | 技术路线 | 风险与代价 | 协议 | 建仓时间 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **cert-playbooks**（本仓库） | 想复现或扩展流水线的开发者 | 浏览器自动化 + 答案库 + 核验脚本 | 人工关卡明确记录；不伪造证书；仍需自己的账号 | MIT | 2026-12-22 |
| [awesome-certificates](https://github.com/PanXProject/awesome-certificates) | 浏览广泛免费课程目录的学习者 | 人工整理的 Markdown 清单 | 链接会失效；无自动化；不核验签发 | CC0-1.0 | 2020-12-24 |
| [Free-Certifications](https://github.com/ArslanYM/Free-Certifications) | 找免费课程清单的学习者 | 人工整理的清单 | 链接会失效；无自动化；不核验签发 | MIT | 2023-04-02 |

需要**可复现的流水线和证据**选本仓库；只想看课程目录选清单。

## 流水线

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-dark.svg">
  <img alt="证书自动化流水线：采题收集题目，答案库把题干映射到选项原文，作答提交答案，取徽章脚本提取 UUID 并下载凭证，归档核验姓名与课程名。人工关卡会中止自动路径。" src="docs/assets/architecture-light.svg">
</picture>

关键护栏是**按选项原文匹配，而不是按索引**。每次 attempt 题干和选项都会重新洗牌，答案库存的是**选项原文**。归档步骤用 `pdftotext` 复核姓名与课程名。身份核验、摄像头监考、小班出勤是真实的人工关卡，只记录、不绕过。

## 30 秒离线 Demo

不需要浏览器、账号或网络：

```bash
git clone https://github.com/yaping-pro/cert-playbooks.git
cd cert-playbooks
node scripts/demo.mjs
```

脚本用合成题干跑两轮，第二轮旋转选项顺序，最后打印 `6/6 checks passed`。这与浏览器脚本使用的文本匹配规则一致。

## 仓库结构

| 目录 | 内容 |
| :--- | :--- |
| `playbooks/` | 每平台一份：精确 URL、及格线、提交命令、踩过的每个坑 |
| `answers/` | 已验证答案库（100 % 得分），新课程采题后可直接照抄格式 |
| `scripts/` | 可运行自动化：采题 → 作答 → 取徽章 → 归档 |
| `docs/` | 背后的推理：判据、浏览器 API 边界、调度模型 |

> 在途 / 待定项目（CS50W、Cybersecurity 等）见 [待定项目台账](playbooks/pending.md)。

## 平台矩阵

| 平台 | 凭证类型 | 及格规则 | 每日上限 | Playbook |
| :--- | :--- | :--- | :--- | :--- |
| Claude Academy | PDF，公开核验页 | **75 %** | **3 枚/日** | [Claude Academy 剧本](playbooks/claude-academy.md) |
| CS50（P / SQL / AI / R / x / W） | PDF，公开 UUID | `check50` 全绿 | — | [CS50 剧本](playbooks/cs50.md) |
| 牛津 Saïd × UNESCO | Accredible 链上凭证 | 模块测验 | — | [牛津剧本](playbooks/oxford-family.md) |
| 牛津 × 哈佛 LWC | PDF | 逐模块变绿 | — | [牛津剧本](playbooks/oxford-family.md) |
| 牛津 TGHN | PDF | 测验 ≥ 80 % | — | [牛津剧本](playbooks/oxford-family.md) |
| 美国 HHS / OHRP | PDF | 完课 | — | [牛津剧本](playbooks/oxford-family.md) |
| IBM Cognitive Class | PNG（元素级裁剪） | 完课 | — | [IBM 剧本](playbooks/ibm-cognitive-class.md) |
| 华为 HarmonyOS | PDF，分级 | 分数段 | — | [华为剧本](playbooks/huawei-harmonyos.md) |
| 伯克利 Agentic AI MOOC | 邮件发 PDF，分级 | 全讲测验（按完成度）+ 公开发学习分享 | — | [伯克利剧本](playbooks/berkeley-agentic-ai.md) |
| 斯坦福 Code in Place | 完课证书 | 6 周 + **小班出勤必修**（不可自动化） | — | [Code in Place 剧本](playbooks/code-in-place.md) |
| gacco × 日本东北大学 | PDF，公开 S3 链接 | ≥ 60 %，平时测验 + 最终课题 | — | [gacco 剧本](playbooks/gacco.md) |
| K-MOOC × 庆熙大学 | 结业证，公开证书查询 | ≥ 60%，每周测验 + 期中 + 期末 | — | [K-MOOC 剧本](playbooks/kmooc.md) |
| Microsoft Applied Skills（AI） | 数字凭证（LinkedIn） | 实验台考核：Beginner 30 分钟 / Intermediate 45 分钟，72 小时后可重考 | — | [Microsoft 剧本](playbooks/microsoft-applied-skills.md) |
| CAAC UOM | 电子合格证明，有效期 2 年 | 45 分钟视频 + 在线考试 ≥ 80 分 + 人脸识别 | 同日最多 2 次 | [CAAC 剧本](playbooks/caac-uom.md) |
| OpenAI Academy | **无** | 课程 + ≥ 80 % | — | [OpenAI 剧本](playbooks/openai-academy.md) |
| 9 个已排除平台 | **无** | — | — | [已排除平台](playbooks/rejected-platforms.md) |

## 快速开始（浏览器流水线）

```bash
git clone https://github.com/yaping-pro/cert-playbooks.git
cd cert-playbooks
cp config.example.json config.json        # 填写 space / workDir / outDir / slug

# 1. 采题：走完所有课时，导出题干与选项（每次 attempt 顺序都会变）
ego-browser nodejs < scripts/claude/harvest.mjs

# 2. 填答案：work/map_<slug>.json，键=题干关键词，值=选项原文
#    格式见 answers/map_*.json（这是拿到 100 % 的那份）

# 3. 作答：按文本点击、翻页、提交
ego-browser nodejs < scripts/claude/solve.mjs

# 4. 取徽章：徽章页取 UUID → 下载 PDF → 归档
ego-browser nodejs < scripts/claude/badge.mjs
```

## 决定成败的八条规则

1. **按原文匹配，绝不按序号。** 每次 attempt 题干顺序与选项顺序都会重新洗牌：按序号答只得 4/8，改按文本匹配同一份卷子拿到 12/12。
2. **及格线各平台不同。** Claude Academy 是 **75 %**，TGHN 是 **80 %**，CS50 是**全绿即过**。把 75 记成 70 会白跑一整轮。
3. **额度卡在门口。** 每日 3 枚用完后，测验页直接显示 `This quiz opens again tomorrow` —— 没有题干也没有选项。但**课时进度不受额度限制**，所以预刷是免费的。
4. **证书靠 UUID 取，不靠按钮。** 页面里 `grep -o 'certificates/[0-9a-f-]\{36\}'`，再 `curl .../<uuid>.pdf?size=letter`；公开地址，无需 Cookie。
5. **前端生成的 PDF 会是空白。** 平台用 `html2canvas` 时，无头截图得到全白页 —— 应改为裁剪 DOM 元素。
6. **人工关卡是真实存在的。** 身份确认、摄像头监考、Google Form 复核、CS50 的姓名勾选都无法自动化；把它们记录成 gate，不要伪造。
7. **`check50` 需要凭据。** 缺少 `CS50_GH_USER` / `CS50_TOKEN` 时它报 `lib50._errors.Error`，看起来像代码错，其实是认证失败。
8. **不可核验的产物不要当证书归档。** OpenAI Academy 没有任何导出路径（`/home/badges`、`/home/credentials` 等全部 404）；自制的汇总页是笔记，不是凭证。

## 安全与诚实

- 本仓库没有伪造证书。每张归档文件都来自签发方控制的端点，并用 `pdftotext` 复核了姓名与课程名。
- 自动化在硬关卡处停止，不尝试绕过。需要真人的环节（监考、身份、法律确认）在 playbook 中记录为 gate。
- 凭据、Cookie 与会话令牌只存在于 `config.json` 与 `~/.local/state`，两者均已 git 忽略。
- 公开文件树**不包含个人邮箱、账号 ID、证书编号或本地用户名**。

## 检索词

免费证书自动化 · 可核验凭证 · 浏览器自动化 playbook · CS50 证书 · Claude Academy · 牛津 Saïd · K-MOOC · gacco · CAAC UOM

## 许可

[MIT](LICENSE) —— 仅覆盖文档与自动化代码；证书本身归各签发机构所有。
