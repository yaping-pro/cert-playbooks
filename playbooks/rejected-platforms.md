# 已排除平台（实测不可自助拿证）

每个平台都留了「为什么排除」的判据，避免以后重复踩。

| 平台 | 表面 | 实测结论 |
| :--- | :--- | :--- |
| **OpenLearn**（英国公开大学） | `badged courses` 有 CPD 徽章 | AI 类课**只发 Statement of Participation**，无 CPD 徽章；带徽章的多为教育/商业/心理 |
| **WIPO Academy** | 联合国知识产权 | 控制台 `No courses`、`You no have certificates yet.`；DL 系列需**审批 + 导师班**，非自助 |
| **WHO Academy** | 免费结业证 | 账号绑 `the test account`，**验证码邮件根本不到**（收件箱/垃圾/存档全空）；且维护窗口频繁 |
| **NVIDIA DLI** | 官方培训 | 免费课程**不发证**；发证课需付费席位 |
| **Kaggle Learn** | Google 血统微证书 | 进度**记在 Learn 后台**，API 推送的 kernel 版本不计分；只有 UI 内 Save Version 才记，且 `kernels.get` 常被风控拒 |
| **DisasterReady** | 人道救援通识 | 单门 online class 只发「course completion」，**无考试、无行业互认**（含金量极低，已拿 1 张即停） |
| **Google Cloud Skills Boost** | 技能徽章 | 课程/徽章过随意，判定为低价值，主动放弃 |
| **NetAcad**（思科） | 官方认证 | 课程完成度走**私有 GraphQL**，逆向有风控风险；已放弃 |
| **CS50 Cybersecurity** | CS50 官方 | 6 个 Google Form + 出镜视频，人工成本极高，主动放弃 |

## 排除的判断标准

一条流水线只有同时满足才值得建：

1. 平台**自己**签发可核验凭证（有 UUID/链上/verify 页）；
2. 判定过程可自动化（客观题、完成度、无摄像头）；
3. 单位时间产出 ≥ 1 张/小时。

三条缺一，进本表。
