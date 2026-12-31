<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="yunfu-mcp-windows — 云蝠 MCP × Windows Codex 只读规划、本地 Bearer 鉴权与握手验真指南" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/yunfu-mcp-windows/">在线接入规划台</a> · <a href="codex-windows.md">Codex 安装指南</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B%20Zero--Dep-C2410C?style=flat-square" />
  <img alt="Windows Codex" src="https://img.shields.io/badge/Target-Windows%20Codex%20MCP-1E3A5F?style=flat-square" />
  <img alt="Offline Plan & Replay" src="https://img.shields.io/badge/Checks-4%20States%20%C2%B7%206%20Receipts-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「先不改任何文件看清接入计划，再用本地 Bearer 脚本把云蝠 MCP 稳稳接进 Windows Codex。」**
>
> **在 Windows 上给 Codex 配置远程流式 HTTPS MCP，最怕覆盖已有配置、把 SaaS API Key 写进受追踪文件，或者中文/空格目录导致握手静默失败。**

**`yunfu-mcp-windows`** 用零依赖 Node.js 24+ 将云蝠智能 MCP（`saas`）在 Windows Codex 中的完整接入收束为三步：**`setup.mjs --plan` 只读规划 → 本地 `.env` 注入 `YUNFU_MCP_TOKEN` → `verify.mjs` 流式握手与工具发现**（实测在含中文与空格路径下完成握手并发现 `83 tools`，详见 [verification.md](verification.md)）。

## 为什么要用它？你能直接获得的 4 个好处

- **1. 担心安装脚本把已有 Codex 配置冲掉 → 只读预览先看计划**
  `node scripts/setup.mjs --plan` 精确标出新建（`create` / `create-blank`）与保留项，零文件写入、零网络请求。
- **2. 远程 MCP 令牌容易误提交进 Git → 本地 `.env` + 动态 Bearer 头**
  本地认证脚本从 `.env` 读取 `YUNFU_MCP_TOKEN` 注入 `Authorization` 请求头，`.env` 与本机生成配置全部被 Git 忽略。
- **3. 握手报错不知卡在鉴权、网络还是工具列表 → 6 种回执离线模拟**
  `node scripts/replay.mjs` 内置 6 种回执样例，清晰判定仅 `ready` 放行，配合 [troubleshooting.md](troubleshooting.md) 秒定位故障。
- **4. 中文或空格目录在 Windows 容易转义出错 → 原生实测通过**
  已在 Windows 中文及空格工作区完成 `saas: initialized, 83 tools discovered` 实测（工具数随账号权限与平台版本变化）。

## AI-Native 一键接入（复制给 Windows Codex / Coding Agent）

```text
请在这台 Windows 电脑上读取 https://github.com/yuxuan6426/yunfu-mcp-windows 的 AGENTS.md 与 codex-windows.md，先做离线预览与回执复核，再按指引接入云蝠 MCP。

【执行步骤】
1. 克隆仓库并保留已有本地配置，先运行只读离线检查（无需联网或凭据）：
   node scripts/setup.mjs --plan
   node scripts/replay.mjs
   node scripts/reuse.mjs show plan
2. 解释 config 与 env 的规划状态，确认新项目返回 create / create-blank 且 written 与 credentialsChecked 均为 false。
3. 需要填写 YUNFU_MCP_TOKEN 或授予工作区信任时停下由我在本机完成；就绪后运行 node scripts/verify.mjs 并回报握手结果、工具数量与待完成事项。
```

## 它是怎么运转的？（本地 Bearer 认证与 MCP 握手闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="从 setup --plan 只读规划、本地 .env Bearer 认证到 Windows Codex 流式 HTTPS 握手与 6 种回执判别闭环" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **只读文件状态规划**：在 [在线接入规划台](https://yuxuan6426.github.io/yunfu-mcp-windows/) 或本机用 `setup.mjs --plan` 核对新建与保留边界。
2. **本地凭据隔离注入**：用户在根目录 `.env` 填入 `YUNFU_MCP_TOKEN`，认证脚本为 Codex 提供 `Authorization: Bearer` 头连接流式 HTTPS 服务。
3. **握手与工具发现验真**：执行 `node scripts/verify.mjs` 校验初始化与工具列表，在工作区新开对话即可调用 `saas` MCP。

## 3 分钟亲自上手（Node.js 24+）

```powershell
git clone https://github.com/yuxuan6426/yunfu-mcp-windows.git
cd yunfu-mcp-windows

# 1. 零网络离线规划与 6 种回执模拟
node scripts/setup.mjs --plan
node scripts/replay.mjs

# 2. 实际初始化（在本地 .env 填入 YUNFU_MCP_TOKEN 后验证握手）
node scripts/setup.mjs
node scripts/verify.mjs
```

## 文档导航与生态联动

- **[codex-windows.md](codex-windows.md)** · **[troubleshooting.md](troubleshooting.md)** — Windows Codex 安装条件、已有配置保留与排障手册
- **[verification.md](verification.md)** · **[index.md](index.md)** · **[vendor/plugin.md](vendor/plugin.md)** — 实测记录、知识索引与官方插件来源
- **[AGENTS.md](AGENTS.md)** · **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — Agent 离线检索与验证入口
- **生态联动**：在 [ClipSignal](https://github.com/yuxuan6426/clipsignal) 外贸获客工作流中承担云蝠外呼 MCP 接入；跨宿主细胞协议见 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**。

## 开源协议

基于 **[MIT License](LICENSE)** 开源。
