---
type: "Runbook"
title: "云蝠 MCP"
description: "Windows 安装与验收"
tags: ["MCP"]
---

# 云蝠 MCP × Windows Codex

[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/yunfu-mcp-windows/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="云蝠 MCP 接入 · PLAN   /   4     MCP   /   6">
</picture>

## 把云蝠 MCP 接入 Windows 上的 Codex

第一次安装、换电脑或已有配置时，先弄清哪些文件要建、哪些要保留。按清单接入云蝠，再用握手和工具目录判断 Codex 是否准备就绪。

**先做一次离线演练**　[选文件状态，生成接入单](https://yuxuan6426.github.io/yunfu-mcp-windows/#plan) · [判断六种回执](https://yuxuan6426.github.io/yunfu-mcp-windows/#judge)

在项目根目录使用 Node.js 24。第一条只看文件状态，第二条读取内置样例。无需登录、安装依赖或填写凭据。

```powershell
node scripts/setup.mjs --plan
node scripts/replay.mjs
```

新项目应显示 `create` 与 `create-blank`。预览不改动文件。六种模拟结果中只有 `ready` 通过，包含两个虚构工具。

<details><summary>复制给 Agent 做离线复核</summary>

> 使用 https://github.com/yuxuan6426/yunfu-mcp-windows 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `node scripts/reuse.mjs show plan`。运行只读预览，解释 config 和 env 两项。无需提供任何路径或文件内容。附上命令、源文件和行号，标明未核实项。只做离线检查。不要读取或输出密钥、改动项目配置、授予信任、连接服务或执行业务操作。

本地检索仅需 Node.js 24，无需联网。

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show plan
```

新项目返回 create 与 create-blank。written 和 credentialsChecked 均为 false。 [查看源文件](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/setup.mjs#L43)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

</details>

**[交给 Codex 安装](codex-windows.md)** · [实测记录](verification.md) · [排障](troubleshooting.md) · [English](README.en.md)

## 复制给 Windows Codex

```text
请在这台 Windows 电脑上读取此仓库的 codex-windows.md，
按指引安装并验证云蝠 MCP：
https://github.com/yuxuan6426/yunfu-mcp-windows

请保留已有配置。需要登录、确认项目可信或填写 SaaS API Key 时，
由我在本机完成。请回报握手结果、工具数量和待完成事项。
```

## 手动接入

先确认有权修改项目。实际连接服务前，请用户确认目标账户、服务地址和工作区信任。

1. **准备环境。** 安装 Windows 版 Codex、Node.js 24 和 Git。打开 Codex 并登录，再克隆本仓库。

   ```powershell
   git clone https://github.com/yuxuan6426/yunfu-mcp-windows.git
   cd yunfu-mcp-windows
   ```

2. **初始化并填入凭据。** 运行下方命令，在项目根目录的 `.env` 填写 `YUNFU_MCP_TOKEN`。在 Codex 中打开此目录，经审核后信任工作区。

   ```powershell
   node scripts/setup.mjs
   ```

3. **验证连接。** 验证通过后，在此工作区新开对话，使用名为 `saas` 的 MCP。

   ```powershell
   node scripts/verify.mjs
   ```

## 2026 年 11 月 21 日的实测记录

```text
saas: initialized, 83 tools discovered.
```

Windows 实测完成了 MCP 握手和工具发现，覆盖含中文、空格的目录。83 是测试账号的观测值，工具数量随账号权限和平台版本变化。详见[实测记录](verification.md)。

## 凭据如何使用

```mermaid
flowchart TD
    A["工作区 .env"] --> B["本地认证脚本"]
    B -->|"Authorization 请求头"| C["Windows Codex"]
    C -->|"流式 HTTPS"| D["云蝠 MCP"]
```

认证脚本读取本地凭据，由 Codex 向云蝠 MCP 发送 Bearer 请求头。Git 忽略 `.env` 与本机生成的配置。[安装条件与已有配置的处理](codex-windows.md)

[知识索引](index.md) · [官方插件来源](vendor/plugin.md) · [MIT 许可](LICENSE)
