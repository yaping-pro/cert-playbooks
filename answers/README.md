# answers/ 答案库

`map_<slug>.json` 是**题干关键词 → 正确选项原文**的映射，`solve.mjs` 靠它抗洗牌。

## 格式

```json
[
  {
    "k": ["package", "multi-step"],
    "a": "Make a skill, keep SKILL.md lean, and push depth into reference.md and scripts Claude runs when needed"
  }
]
```

- `k`：题干里必然出现的 2–4 个关键词（小写，`norm()` 后比较）
- `a`：**选项原文**（不是索引！选项每次 attempt 重新洗牌，索引不可复用）

## 已解出（全部 100% 验证）

| 文件 | 课程 | 分数 |
| :--- | :--- | :--- |
| `map_claude-code-in-action.json` | Claude Code in Action | 8/8 = 100% |
| `map_tool-use-with-the-messages-api.json` | Tool Use with the Messages API | 12/12 = 100% |
| `map_introduction-to-evals.json` | Introduction to Evals | 12/12 = 100% |

`quiz_<slug>.json` 是采题原始结果（每题 `{no,total,kind,stem,opts}`），用于回溯与新建 map。

## 新增课程的流程

```bash
# 1) 采题
jq '.slug="<new-slug>"' config.json > /tmp/c && mv /tmp/c config.json
ego-browser nodejs < scripts/claude/harvest.mjs

# 2) 看 work/quiz_<new-slug>.json，手写 map
#    （题干关键词取最独特的 2–4 个词，答案必须是选项原文）

# 3) 作答 → 取徽章
ego-browser nodejs < scripts/claude/solve.mjs
ego-browser nodejs < scripts/claude/badge.mjs
```
