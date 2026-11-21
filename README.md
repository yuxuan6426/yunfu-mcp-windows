---
type: "Runbook"
title: "云蝠 MCP · Windows Codex"
description: "在 Windows 上配置并验证云蝠 MCP。"
tags: ["Windows", "Codex", "MCP"]
---

# 云蝠 MCP × Windows Codex

让 Windows 上的 Codex 连接云蝠智能。将此仓库发给目标设备上的 Codex，即可从环境检查走到握手验证。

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

## 实测结果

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
