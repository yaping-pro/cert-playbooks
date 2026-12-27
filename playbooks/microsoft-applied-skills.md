# Playbook：Microsoft Applied Skills（AI 相关凭证）

- 平台：<https://learn.microsoft.com/en-us/credentials/applied-skills/>
- 性质：免费、实操实验台（virtual lab）考核，可取数字凭证并挂 LinkedIn；非视频课，无传统选择题。
- 语言：**英文**（实验说明与邮件均为英文）。
- 时长（官方）：Beginner **30 分钟**、Intermediate **45 分钟**，可申请少量加时；推文所说「2 小时」与官方口径不符。
- 重考：每次尝试后需等 **72 小时**；已通过记录进 profile/transcript。
- 实验加载需几分钟；开始后不可中途保存、退出即评分。

## AI 相关凭证（共 12 个，2 个已退役）

> 已退役：`Create an AI agent`、`Implement knowledge mining with Azure AI Search`。

| 名称 | 级别 | 产品 | 入口 |
| :--- | :--- | :--- | :--- |
| Accelerate AI-assisted development by using GitHub Copilot | Intermediate | GitHub | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/accelerate-app-development-by-using-github-copilot/) |
| Build AI-powered solutions by using Microsoft Azure Database for PostgreSQL | Intermediate | Azure Database for PostgreSQL | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/build-ai-powered-solutions-by-using-microsoft-azure-database-for-postgresql/) |
| **Build an agent in Microsoft Copilot Studio** | Intermediate | Copilot Studio | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/build-an-agent-in-microsoft-copilot-studio/) |
| Develop a Generative AI Chat App Using the Microsoft Foundry SDK | Intermediate | Microsoft Foundry | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/build-a-generative-ai-chat-app/) |
| Develop an agent with integrated tools | Intermediate | Microsoft Foundry | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/develop-an-agent-with-integrated-tools/) |
| Enhance agents with autonomous capabilities | Intermediate | Copilot Studio | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/enhance-agents-with-autonomous-capabilities/) |
| Generate reports with AI research agents | Beginner | Copilot Studio / M365 Copilot | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/generate-reports-with-ai-research-agents/) |
| Get started developing agents in Microsoft Foundry | Beginner | Microsoft Foundry | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/get-started-developing-agents-in-microsoft-foundry/) |
| Integrate model context protocol tools with agents in Microsoft Foundry | Intermediate | Microsoft Foundry | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/integrate-model-context-protocol-tools-with-agents-in-microsoft-foundry/) |
| Streamline business workflows with AI chat | Beginner | Copilot Studio / M365 Copilot | [凭证页](https://learn.microsoft.com/en-us/credentials/applied-skills/streamline-business-workflows-with-ai-chat/) |

## 推荐优先级

1. **Build an agent in Microsoft Copilot Studio**（Intermediate，2026-11-13 内容大更新）：与推文一致；评估覆盖建 agent、知识、skills、workflow、tools、发布。
2. **Get started developing agents in Microsoft Foundry**（Beginner，30 分钟）：先熟悉 Foundry 实验台的最低门槛。
3. **Develop an agent with integrated tools** / **Integrate MCP tools with agents in Foundry**：进阶 Agent 工程。
4. **Develop a Generative AI Chat App Using the Microsoft Foundry SDK**：偏代码。
5. **Build AI-powered solutions by using Azure Database for PostgreSQL**：RAG / embedding / 语义检索。

## 官方 Prepare 学习路径（2026-11-11 更新，5 模块）

<https://learn.microsoft.com/en-us/training/paths/create-agents-github-copilot-harness-copilot-studio/>

1. Explore Microsoft Copilot Studio and agent harnesses
2. Create instruction-driven agents in Microsoft Copilot Studio
3. Ground and extend agents with knowledge, tools, and skills
4. Automate agent tasks with workflows in Microsoft Copilot Studio
5. Evaluate, publish, and manage agents in Microsoft Copilot Studio

## Copilot Studio 实验台逐项实操清单（APL-6006）

来源：官方 Study Guide <https://learn.microsoft.com/en-us/credentials/applied-skills/resources/study-guides/apl-6006>（2026-11-13 更新）。实验台任务通常 12–16 个，Intermediate 限时 45 分钟。

### 0. 进实验台前的准备

- [ ] 用 Microsoft Learn 账号登录 <https://copilotstudio.microsoft.com/>，确认有可创建/发布的 environment。
- [ ] 记住入口：Home → **Agent** tile，或 Agents → **New agent**。
- [ ] 实验环境账号密码、邮箱在右侧 Instructions 面板；先读完全部模拟邮件再动手。

### 1. 创建并配置 agent（Create and configure an agent）

- [ ] Home 选 **Agent**（或 Agents → **New agent**）→ 输入 agent 名称。
- [ ] **首次保存前**点工具栏 `…` → **Settings** → **Agent details**：
  - [ ] 设置 **Solution**（按题目要求）
  - [ ] 设置 **Primary language**（按题目要求）
  - [ ] Schema name 可留空自动生成（首次保存后只读）
- [ ] **Build** 标签 → **Instructions** 写清 role / tone / scope / boundaries。
- [ ] 工具栏 `…` → **Settings** → **Greeting & prompts** → **Add a suggested prompt** 添加建议提示词。
- [ ] 点 **Save** 保存。
- [ ] **Preview** 里发一句话验证 welcome message 与 suggested prompts 生效。

### 2. 配置生成式 AI 与知识（Configure generative AI and knowledge）

- [ ] `…` → **Settings** → **AI & behavior** → **Moderation level** 选题目要求档位（Minimum / Low / Medium / High / Maximum）。
- [ ] **Build** → 右侧 **Model** 列表 → 选 **Auto** 或题目指定模型 → **Save**。
- [ ] 关闭 web search：**Build** → **Knowledge** → **Add knowledge** → **Public websites** → 关闭 **Search all websites** 开关；或点 Knowledge 区里 **Search all websites** chip 的 `×`。
- [ ] **Build** → **Knowledge** → **Add knowledge** 添加源（上传文档、SharePoint、Public website 等）→ 按类型完成配置 → **Add / Save**。
- [ ] 用 **Preview** 提一个必须依赖该知识源的问题，确认引用与回答来自该源。

### 3. 创建并配置 skills（Create and configure skills）

- [ ] **Build** → 右侧组件面板 **Skills** → **Add skill**。
- [ ] 新建：选 **Create from blank**：
  - [ ] **Name**：小写字母/数字/连字符，不以连字符开头或结尾
  - [ ] **Description**：说明技能做什么、何时触发（orchestration 靠它选技能）
  - [ ] **Instructions**：Markdown 写步骤、输出格式、边界
  - [ ] **Create**
- [ ] 修改：点技能打开配置面板 → 改 Name / Description / Instructions → **Save**。
- [ ] 删除：组件面板里点技能右侧 `X` → 确认删除。
- [ ] **Preview** 里触发该技能，确认 agent 会调用它。

### 4. 配置 agentic workflow（Configure an agentic workflow）

- [ ] 在 **Workflows** 页新建/打开 workflow，进入 **Build** 标签的 designer。
- [ ] 增步骤：在某张卡片下点 **Add a step**，搜索动作/连接器并添加。
- [ ] 删步骤：在卡片上点 **Delete** 图标删除。
- [ ] 配置输入/输出：点卡片 → 右侧配置面板设置参数；为 agent 调用场景保留 **When an agent calls the flow** 触发器与 **Respond to the agent** 节点。
- [ ] 人机交互：加入 HITL 节点（**Human request for information** / **Approvals** / Teams Adaptive Card），或让 inline agent 用 **Request assistance**；workflow 会暂停等人回复后继续。
- [ ] Agent 交互：用 workflow 里的 **Agent node** 调用另一个 agent。
- [ ] 监控：**Test** 运行整条流程；在 **Activity** 面板查看 run 状态（Running / Waiting / Succeeded / Failed），点 run 看每步输入输出；红色错误先修到 0 再 **Publish**。
- [ ] 保存并 **Publish** workflow，再回 agent 的 **Build → Tools** 确认已挂上。

### 5. 配置 tools（Configure tools）

- [ ] **Build** → 组件面板 **Plugins / Add tool** → 对话框里用 All / Connectors / Workflows / Skills 筛选。
- [ ] 选目标工具 → 看详情 → **Add**。
- [ ] 按需认证/选具体 action，并核对工具 name + description（agent 据此决定何时调用）。
- [ ] 需要自定义工具：**Add new** → 选 **Skills / Model Context Protocol (MCP) / Workflow**。
- [ ] 配置工具输入/输出（参数、连接、认证）。
- [ ] 在 **Instructions** 里写明“何时用这个工具、传什么参数、拿到结果后怎么回复”。
- [ ] **Preview** 提问触发该工具，打开 activity trace 确认调用成功。

### 6. 分享与发布（Share and publish）

- [ ] **Preview** 全套验证通过后再发布。
- [ ] 点右上角 **Publish** → 在 **Publish agent** 对话框核对名称/描述/instructions 完整性 → 选 channel → 确认 **Publish**。
- [ ] 分享：工具栏 **Share** 图标 → 输入用户/组/邮箱 → 选 **Access level**（Can edit / Can use / Can view analytics）→ **Share** → 等待 “Agent shared successfully”。
- [ ] 发布后改动需再次 **Publish** 才生效。
- [ ] 实验结束点 **Submit Assessment**；退出即评分，不能回头改。

## 注意事项

1. 实验是实操任务（通常 12–16 个），不是选择题；需在实验内按邮件说明在真实界面操作。
2. 实验需登录 Microsoft Learn 账号；会录制鼠标与输入用于质检。
3. 开始即计时，无法暂停；退出即提交评分。
4. 先跑通官方 Prepare 学习路径与实验台熟悉流程，再点 Take the assessment。
