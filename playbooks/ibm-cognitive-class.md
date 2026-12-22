# Playbook：IBM Cognitive Class（courses.cognitiveclass.ai）

## 发证机制

| 项 | 实测 |
| :--- | :--- |
| 入口 | `https://courses.cognitiveclass.ai/dashboard` |
| 账号 | 邮箱激活后即用（无独立注册门槛） |
| 出证 | 课程 100% 完成 → `Your certificate is ready` → `View My Certificate` |
| 形式 | PDF（可另存 PNG） |
| 无考试 | 以「课件完成度」判定，非测验 |

## 已拿

| 编号 | 课程 |
| :--- | :--- |
| 19 | Machine Learning with Python (ML0101EN) |
| 20 | Deep Learning Fundamentals (ML0115EN) |
| 21 | Prompt Engineering for Everyone |

## 复现

1. 登录 → `Dashboard` 看 `Your certificate is ready` 的课程；
2. 点 `View My Certificate` → 等 PDF 渲染；
3. `waitForEvent("download")` 保存，重命名 `NN_IBM_CognitiveClass_<Course>.pdf`；
4. **截图/打印保存时要整页居中**：`page.pdf({format:"A4", printBackground:true})` 只对证书本体元素截图，不要整页截图（会带侧边栏，出现「靠上/靠下」的排版错位）。

## 陷阱

1. **没有真正的「下载」按钮**：很多课只有 `View My Certificate` 打开一个 PDF 视图，必须用 `page.pdf()` 或打印另存。
2. **打印版式偏移**：用元素级 `boundingBox()` + `clip` 截图，避免视口高度差异导致留白不均。
3. 完成度偶发不回写：刷新一次 dashboard 再判断，别重复刷课。
