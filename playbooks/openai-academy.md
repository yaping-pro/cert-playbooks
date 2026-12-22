# OpenAI Academy：**没有证书**（反 playbook）

> 结论先行：`academy.openai.com` **不签发任何可验证凭证**。10 门课全部 `Passed` 也只有学习记录。

## 实测证据

| 探测 | 结果 |
| :--- | :--- |
| `/home/badges` `/badges` `/home/credentials` `/home/achievements` `/home/my-badges` | 全部 **404** |
| `openaiacademy.credly.com` | 不可达 |
| `my-courses` 页 | 只有 `Completed / Assessed` 状态 + 日期，无下载/分享 |
| 邮件 | 只有「去参加 assessment」的提示，**无徽章签发信** |

## 能做什么

| 用途 | 说明 |
| :--- | :--- |
| 学习记录 | 截图 `my-courses` 页（含登录头像 + 地址栏）作为过程材料 |
| 课程本身 | 9 门评估已 100%/95% 通过，客观事实可用 |

## 不要做什么

- ❌ 不要把这些记录编号入证书库（会被误当可验证资质）。
- ❌ 不要轮询 Accredible/Credly（不存在对应记录，纯浪费）。
- ❌ 不要为了「凑证书」反复重考（无凭证产出）。

## 若将来改版

盯这三个信号即可判断是否开始发证：

```text
GET /home/badges            # 200 且含 badge 卡片
GET /api/v1/credentials     # 200
邮件中出现 accredible|credly|badge
```
