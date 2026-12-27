# Playbook：gacco（NTT docomo × 日本东北大学 免费课程证书）

## 发证机制

| 项 | 实测 |
| :--- | :--- |
| 入口 | `lms.gacco.org`，免费课程 Enroll 即可学 |
| 课程 | `course-v1:gacco+ga149+2026_06`（社会の中のAI，东北大学 ga149） |
| 凭证 | PDF 修了証，**公开 S3 链接**（`cert.gacco.org/.../<username>_<id>.pdf`），无核验页 |
| 及格 | 综合成绩 **≥ 60 %**；进度页显示 100 % 后出现 `Request Certificate` |
| 机会 | **每个测验/最终课题只有 1 次提交机会**，错一题即丢该题分 |

## 自动化流程

1. 登录后遍历课程所有 `vertical` 块，导出每个题目的 `.problems-wrapper` 题干与选项。
2. 同时用 `ego-browser` 抓每个课时的视频字幕（transcript）作为作答依据，答案写入 `answers.json`。
3. 逐题在 `.problems-wrapper` 内点选 / 选择下拉项，再点 `Submit`。
4. 完成后打开 `/progress`，确认 `100%` 与 `Request Certificate` 按钮，点击后**刷新页面**取下载链接。
5. 下载 PDF 后 `pdftotext` 核对姓名与课程名，归档为 `gacco_ga149_AI.pdf`。

## 陷阱

1. **下拉框有占位符**：`<select>` 第一个选项是 `Select an option`，编号选项要从 index 1 开始偏移；否则整题选错且无重试。
2. **最终课题是 parent vertical + child vertical**：直接进 parent 只看到空壳，必须进 `問題1～5` 子块（`block@561e42da...`）才有 5 个 `.problems-wrapper`。
3. **提交后页面不会自动更新得分**：需等待 `You have used 1 of 1 attempt` 出现再读分。
4. **1 次机会**：提交前务必用字幕复核多选与正误题；错题无法重来。
5. **证书按钮只有一次**：点 `Request Certificate` 后提示"正在生成"，刷新即可看到 `Download Your Certificate`，直接保存公开链接。
