<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="yunfu-mcp-windows — Yunfu VoiceAgent MCP Setup, Local Bearer Auth & Handshake Verification for Windows Codex" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en">Interactive Setup Planner</a> · <a href="codex-windows.md">Codex Setup (ZH)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B%20Zero--Dep-C2410C?style=flat-square" />
  <img alt="Windows Codex" src="https://img.shields.io/badge/Target-Windows%20Codex%20MCP-1E3A5F?style=flat-square" />
  <img alt="Offline Plan & Replay" src="https://img.shields.io/badge/Checks-4%20States%20%C2%B7%206%20Receipts-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Preview every file change read-only first, then wire Yunfu MCP into Windows Codex using local Bearer auth and verified tool discovery."**
>
> **Connecting remote streamable HTTPS MCP servers on Windows Codex risks clobbering existing configs, committing tokens, or failing silently under CJK/space directory paths.**

**`yunfu-mcp-windows`** uses zero-dependency Node.js 24+ to guide clean Yunfu MCP (`saas`) setup in three explicit steps: **`setup.mjs --plan` dry-run preview → local `.env` `YUNFU_MCP_TOKEN` → `verify.mjs` handshake & tool discovery** (verified on Windows paths containing CJK characters and spaces: `saas: initialized, 83 tools discovered`, see [verification.md](verification.md)).

## Why Use It? Four Concrete Benefits

- **1. Fear of overwriting existing Codex configs → Read-only `--plan` preview**
  `node scripts/setup.mjs --plan` reports `create`, `create-blank`, and preserve actions with zero writes and zero network calls.
- **2. Remote API tokens leaking into Git → Local `.env` Bearer auth**
  A local auth script reads `YUNFU_MCP_TOKEN` from `.env` to supply `Authorization` headers while Git ignores `.env` and local generated configs.
- **3. Ambiguous MCP handshake failures → 6-outcome offline replay**
  `node scripts/replay.mjs` contrasts six handshake receipts so only `ready` proceeds, paired with [troubleshooting.md](troubleshooting.md).
- **4. Fragile Windows path quoting → Tested on CJK & space directories**
  Verified end to end on Windows workspaces with non-ASCII and space characters.

## AI-Native One-Click Entry (Paste into Windows Codex / Coding Agent)

```text
Use a local checkout of https://github.com/yuxuan6426/yunfu-mcp-windows. Read AGENTS.md and codex-windows.md while preserving existing configs.

[Steps]
1. Run offline read-only checks first (Node.js 24+, zero network, zero secrets):
   node scripts/setup.mjs --plan
   node scripts/replay.mjs
   node scripts/reuse.mjs show plan
2. Explain the planned actions for config and env (a fresh checkout yields create / create-blank with written: false and credentialsChecked: false).
3. Pause whenever YUNFU_MCP_TOKEN or workspace trust is required so I configure it locally, then run `node scripts/verify.mjs` and report handshake status and tool count.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Plan config states offline, inject local Bearer auth from .env, and verify Windows Codex MCP handshake" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Plan Before Writing**: Inspect all four file states in the [interactive planner](https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en) or via `setup.mjs --plan`.
2. **Local Bearer Injection**: User populates `.env` locally; the auth wrapper supplies Bearer headers for streamable HTTPS MCP.
3. **Handshake Verification**: `verify.mjs` checks initialization and tool discovery before starting a fresh Codex session with `saas`.

## 3-Minute Quickstart (Node.js 24+)

```powershell
git clone https://github.com/yuxuan6426/yunfu-mcp-windows.git
cd yunfu-mcp-windows
node scripts/setup.mjs --plan
node scripts/replay.mjs
```

## Documentation & Ecosystem

- **[codex-windows.md](codex-windows.md)** · **[troubleshooting.md](troubleshooting.md)** · **[verification.md](verification.md)** — Setup conditions, troubleshooting & live verification log
- **[AGENTS.md](AGENTS.md)** · **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — Machine lookup & offline replay tasks
- **Ecosystem**: Powers Yunfu VoiceAgent MCP inside [ClipSignal](https://github.com/yuxuan6426/clipsignal); cross-harness protocol in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**.

## License

Released under the **[MIT License](LICENSE)**.
