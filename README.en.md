---
type: "Runbook"
title: "Yunfu MCP · Windows Codex"
description: "Set up and verify Yunfu MCP on Windows."
tags: ["Windows", "Codex", "MCP"]
---

# Yunfu MCP × Windows Codex

Connect Codex on Windows to Yunfu MCP. Share this repository with Codex on the target computer to start setup and verify the connection.

**[Hand setup to Codex](codex-windows.md)** · [Verification](verification.md) · [Troubleshooting](troubleshooting.md) · [简体中文](README.md)

## Copy into Codex on Windows

```text
On this Windows computer, read codex-windows.md in
https://github.com/yuxuan6426/yunfu-mcp-windows and follow it to set up
and verify Yunfu MCP.

Preserve existing configuration. Let me handle sign-in, workspace
trust, and the SaaS API key locally. Report the handshake status,
the number of discovered tools, and any remaining steps.
```

## Manual setup

1. **Prepare the environment.** Install Codex for Windows, Node.js 24, and Git. Open Codex and sign in, then clone this repository.

   ```powershell
   git clone https://github.com/yuxuan6426/yunfu-mcp-windows.git
   cd yunfu-mcp-windows
   ```

2. **Initialize and add your key.** Run setup, then enter your SaaS API key as `YUNFU_MCP_TOKEN` in the repository's `.env`. Open that directory in Codex, review it, and trust the workspace.

   ```powershell
   node scripts/setup.mjs
   ```

3. **Verify the connection.** Once verification passes, open a new chat in that workspace to use the `saas` MCP server.

   ```powershell
   node scripts/verify.mjs
   ```

## Verified on Windows

```text
saas: initialized, 83 tools discovered.
```

The Windows test verified the MCP handshake and tool discovery, including from a path with Chinese characters and spaces. The observed count was 83. Your count may vary with account permissions and service version. See the [verification record](verification.md).

## How credentials flow

```mermaid
flowchart TD
    A["Workspace .env"] --> B["Local auth helper"]
    B -->|"Authorization header"| C["Windows Codex"]
    C -->|"Streamable HTTPS"| D["Yunfu MCP"]
```

The helper reads the local credential, and Codex sends a Bearer header to Yunfu MCP. Git ignores the `.env` file and generated device config. [Prerequisites and configuration conflicts](codex-windows.md)

[Knowledge index](index.md) · [Official plugin source](vendor/plugin.md) · [MIT license](LICENSE)
