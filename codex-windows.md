---
type: "Runbook"
title: "交给 Codex · Windows 从零安装"
description: "供 Codex 执行的云蝠 MCP 安装和验收指引。"
tags: ["Windows", "Codex", "MCP", "安装"]
sources:
  - {"id": "codex", "title": "OpenAI Codex 安装入口", "resource": "https://openai.com/codex/"}
  - {"id": "node", "title": "Node.js 官方下载", "resource": "https://nodejs.org/en/download"}
  - {"id": "git", "title": "Git for Windows 官方安装", "resource": "https://git-scm.com/install/windows"}
  - {"id": "config", "title": "Codex 本地 MCP 配置参考", "resource": "https://learn.chatgpt.com/docs/config-file/config-reference"}
  - {"id": "yunfu", "title": "云蝠智能控制台", "resource": "https://agent.ccgpt.net/#/"}
---

# 交给 Codex · Windows 从零安装

在当前 Windows 设备的独立工作区配置云蝠 MCP，并确认握手和工具发现。把仓库链接发给目标设备上的 Codex，即可让它读取这份指引。

> 请读取本仓库的 `codex-windows.md`，在这台 Windows 电脑上安装并验证云蝠 MCP。保留已有配置。需要登录、确认项目可信或填写 SaaS API Key 时，由我在本机完成。最后回报握手状态与工具数量。

## 1. 检查 Windows 环境

- 尚未安装 Codex 时，由用户从官方入口安装 Windows 版，登录并打开 Codex。已安装时用 `codex --version` 确认终端入口。[^codex]
- 检查 `node --version` 和 `git --version`。Node.js 24 是实测基线。缺项时使用下面的官方安装入口，在新终端复查。[^node][^git]
- 有可用的现有检出时，先检查 Git 状态并保留用户改动。其余情况克隆到独立目录，再用 Codex 打开。

```powershell
git clone https://github.com/yuxuan6426/yunfu-mcp-windows.git
cd yunfu-mcp-windows
```

## 2. 初始化并交接凭据

先在项目根目录做两项离线检查。

```powershell
node scripts/setup.mjs --plan
node scripts/replay.mjs
```

第一条命令按文件状态生成计划。已有配置返回 `review`，即使它与当前模板一致也需要人工核对。已有 `.env` 返回 `preserve`，凭据是否有效仍然未知。预览不读取这两个文件的内容，也不写入文件。第二条只用[合成样例](examples/offline.json)复查判定逻辑。

单独运行 `--help` 查看用法。拼写有误或组合多个选项时，脚本返回退出码 2。获得在该设备写入的授权后再继续。

核对[初始化脚本](scripts/setup.mjs)和[认证脚本](.codex/cloudbat-headers.mjs)，在项目根目录执行：

```powershell
node scripts/setup.mjs
```

脚本按当前路径生成 `.codex/config.toml`，并在缺少 `.env` 时创建模板。遇到不同的现有配置时，用 `node scripts/setup.mjs --print-config` 取得配置段，保留原有设置并合并唯一的 `[mcp_servers.saas]` 段。用户审核后在 Codex 中确认信任工作区。[^config]

由用户在云蝠控制台的「连接 Agent → 凭据管理」获取 SaaS API Key，并直接填进项目根目录的 `.env`。检查只报告凭据是否已配置，凭据值留在本机文件。[^yunfu]

```dotenv
YUNFU_MCP_TOKEN=
```

目标为流式 HTTP 端点 `https://ai.telrobot.top/cli/mcp`，MCP 名称是 `saas`。见[实测记录](verification.md)。

## 3. 验收并回报

先确认用户授权连接云蝠。检查当前目录、生成的配置和信任范围。只需看用法时运行 `node scripts/verify.mjs --help`。

```powershell
node scripts/verify.mjs
```

脚本在临时 Codex 会话中验证握手和工具发现。成功时报告 `saas: initialized, … tools discovered.`。用户随后可在同一目录新开项目对话使用 `saas`。

回报握手状态、发现的工具数和剩余步骤。缺登录、凭据或工作区信任时，指出具体缺项。若是配置加载问题、HTTP 401 或旧地址 403，按[排障指南](troubleshooting.md)定位后再验收。通话、短信和其他业务操作由用户另行发起。

## English handoff

Use the [English README](README.en.md) for the copyable prompt and quick start. On a fresh Windows computer, install Codex, Node.js 24, and Git from the official sources below. Clone to a dedicated directory and run setup. Have the user trust the project and enter the key in its local `.env`, then run the verifier. Preserve any existing configuration and report the handshake and observed tool count.

[^codex]: <https://openai.com/codex/>
[^node]: <https://nodejs.org/en/download>
[^git]: <https://git-scm.com/install/windows>
[^config]: <https://learn.chatgpt.com/docs/config-file/config-reference>
[^yunfu]: <https://agent.ccgpt.net/#/>
