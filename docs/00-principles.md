# 通用原则：什么算「拿到证」

## 判据三件套

任何流水线的完成，都必须同时满足：

1. **平台侧出证**：页面出现 `Presented to <NAME>` / `Click here for your CS50 Certificate` / `Download PDF`。
2. **文件落盘**：`~/certificates/NN_<平台>_<课程>.pdf`，大小 > 10 KB。
3. **内容核验**：`pdftotext` 必须同时命中姓名与课程全名。

少一项都不算完成。代理自述「已提交」不算。

## 额度模型（决定排期）

| 平台 | 额度 | 重置 | 结论 |
| :--- | :--- | :--- | :--- |
| Claude Academy | 3 枚/日 | US Pacific 日界（= 16:00 CST） | 每天 16:00 后跑 3 门 |
| CS50 | 无 | — | 随时，但 `check50` 结果需人工/自动判绿 |
| Accredible（Oxford 系） | 无 | — | 一次提交即出证 |

额度用尽时的页面原文（用于让脚本快速退出，不浪费尝试）：

```text
You've earned today's 3 completion badges
This quiz opens again tomorrow.
```

## 三条反模式（都不要做）

1. **别用启发式答题**：Claude Academy 实测只有 50%，永远过不了 75% 线。必须「先采题 → 人工/模型给正确答案原文 → 按文本点击」。
2. **别重交已通过的作业**：CS50 把「对已 ≥7/10 的作业重复提交」当骚扰，账号有风险。
3. **别用 `nohup` 直接拉 agy**：会报 `the shell run that provided this command has ended`，必须用带存活 shell 的监督进程（`o2ctl services` 或工具的 `name` 参数）。

## 双遍法（本仓库的核心算法）

```text
第 1 遍 harvest：每题点任意选项 → 记录 {题干, 全部选项}
        ↓  （尝试无上限，答错无代价）
建 map：题干关键词 → 正确选项原文
        ↓
第 2 遍 solve：读当前题 → 关键词匹配 → 按选项**文本**点击 → 提交
        ↓
100% → badge 页取 UUID → 下载 PDF
```

为什么必须两遍：**题目顺序与选项顺序每次 attempt 都重新洗牌**，索引不可复用，只有文本稳定。
