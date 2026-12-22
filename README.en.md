---
type: "Runbook"
title: "Yunfu MCP"
description: "Windows setup"
tags: ["MCP"]
---

# Yunfu MCP × Windows Codex

[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Yunfu MCP · PLAN   /   4     MCP   /   6">
</picture>

## Connect Codex on Windows to Yunfu MCP

Set up Yunfu MCP for Codex on a new PC or in an existing workspace. See which files to create or keep, then check the handshake and tool catalog.

**Try it offline**　[Make a handoff checklist](https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en#plan) · [Read six sample results](https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en#judge)

From the project root with Node.js 24, inspect file states and replay the included fixtures. No packages, sign-in or credentials are required.

```powershell
node scripts/setup.mjs --plan
node scripts/replay.mjs
```

A fresh checkout returns `create` and `create-blank`. The preview writes nothing. Of the six synthetic results, only `ready` passes with two fictional tools.

<details><summary>Copy a read-only check for an agent</summary>

> Use a checkout of https://github.com/yuxuan6426/yunfu-mcp-windows. Read AGENTS.md, preserve local changes and run `node scripts/reuse.mjs show plan` at the root. Run the read-only plan and explain config and env. Omit all local paths and file contents. Cite the command and source lines. Identify anything unverified. Use offline checks only. Leave keys, settings and project trust untouched. Do not connect to services or invoke business tools.

Local lookup requires Node.js 24 and works offline.

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs show plan
```

New projects return create and create-blank. Both written and credentialsChecked are false. [Inspect source](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/setup.mjs#L43)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

</details>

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

Get permission to edit the project, then have the user confirm the account, service endpoint and workspace trust before a live connection.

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

## Windows verification on November 21, 2026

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
