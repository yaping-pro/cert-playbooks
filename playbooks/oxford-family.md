# Playbook：牛津体系与联合国机构（Accredible / 结业测）

## 已拿

| 平台 | 证书 | 关键机制 |
| :--- | :--- | :--- |
| Oxford Saïd × UNESCO | AI and Digital Transformation in Government | 课程 → 结业测 → **Accredible** 链上凭证 |
| Oxford Saïd × UNESCO | AI, Justice, and the Rule of Law | 同上（另带英国 CPD 标） |
| Oxford × Harvard（LWC） | 5 张模块证 | 每节「视频播完 + 读完 + 答完测 + 点开热点」四绿 |
| TGHN（牛津医学系） | 7 张 | 每门测 ≥80% 即时出证 |
| HHS / OHRP | 5 张 | 免注册，答完即出 |
| UN / Helsinki | Elements of AI | 25 题全通 → ECTS 学分 |

## 机制差异（决定能不能自动化）

| 类型 | 判定 | 自动化 |
| :--- | :--- | :--- |
| 结业测 ≥80% | 客观题，即时判分 | ✅ 全自动 |
| SCORM 学习进度 | `cmi.core.lesson_status=completed` 由播放器上报 | ⚠️ 需注入完成度或真实播完 |
| Accredible 凭证 | 出证后邮件/页面给链上链接 | ✅ 取链接即下载 |
| 热点全绿 | 每节所有热点必须点开 | ✅ 逐节点击 |

## 牛津统一身份（最常见卡点）

Oxford Saïd 的 Canvas 走 `login-oso.sbs.ox.ac.uk`（Azure B2C）+ **OU 强制 6 位邮箱验证码**。

- 验证码**只在重发后的新码有效**，旧码立刻作废（`Please enter a valid code`）。
- 邮件可能投递到 Outlook 的「对话历史」而非收件箱；`himalaya` 三处都查过仍可能为空 → 必须让本人取码。
- 登录成功后会话在**独立 task space 里不复用**，需要浏览器主 Cookie 刷新。

## TGHN / HHS 要点

- TGHN：注册 → 邮箱激活 → 选课 → 测验 ≥80% → 证书 PDF（姓名取账户资料，**改资料不回写旧证**）。
- HHS/OHRP：**免注册**，直接学完答完即下载；含金量低（等同听课记录），仅作数量。

## 反模式

- **改名不回写**：Accredible/TGHN 的证书姓名在**签发时冻结**，verify 页显示的是账户当前名。要改名只能「重出证」，不是「改档案」。
- **不要把自述记录当证书**：OpenAI Academy 这类只有学习记录的，不能编进证书编号。
