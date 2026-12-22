---
type: "Runbook"
title: "Yunfu MCP offline lookup"
description: "Locate the preview code, replay fixtures and inspect dated evidence."
tags: ["MCP", "Codex", "Windows"]
---

# yunfu-mcp-windows · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/yunfu-mcp-windows/?lang=en) · [JSON](../agent.json)

The scripts directory holds setup and verification code. See examples/offline.json for four plans and six synthetic results. The November 21, 2026 live test is recorded in verification.md.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Node.js 24

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search plan
node scripts/reuse.mjs show plan
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## plan · Preview project file changes

Run the read-only plan and explain config and env. Omit all local paths and file contents.

```sh
node scripts/reuse.mjs show plan
```

The preview checks file states without reading existing settings or credentials. [`scripts/setup.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/setup.mjs#L43)

New projects return create and create-blank. Both written and credentialsChecked are false.

Verify at the root

```sh
node scripts/setup.mjs --plan
```


## merge · Review a merge without replacing local settings

Read the instructions and explain how to review the saas entry while preserving existing settings. Return steps only.

```sh
node scripts/reuse.mjs show merge
```

A generated TOML snippet depends on the project location. Setup stops on a conflict. [`codex-windows.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/codex-windows.md#L50)

Keep existing settings and .env. Review one project-local saas entry.


## discovery · Separate initialization from tool discovery

Replay all six fixtures. Report the reasons, counts and scope.

```sh
node scripts/reuse.mjs show discovery
```

The classifier checks the selected server, capabilities, discovery errors and tool structure. [`scripts/discovery.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/discovery.mjs#L6)

Only ready returns 2. The other five counts are null. No live handshake occurs.

Verify at the root

```sh
node scripts/replay.mjs
```


## stop · Locate setup and sign-in issues

Use the public guide to distinguish a missing saas server from a missing credential.

```sh
node scripts/reuse.mjs show stop
```

Distinguish setup, authentication and discovery. Endpoint observations are dated. [`troubleshooting.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/troubleshooting.md#L15)

Check the project and trust scope for configuration issues. The user manages credentials locally.


## history · Trace the observation of 83 tools

Compare dates, environments, evidence and limitations for the live record and offline replay.

```sh
node scripts/reuse.mjs show history
```

The historical test covered two Windows paths. The tool count belonged to that account. [`verification.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/verification.md#L31)

83 was observed on November 21, 2026. The fixtures cannot establish current service status.


## verify · Repeat offline tests and check the knowledge bundle

Run only the offline suite and node scripts/check-okf.mjs. Report totals and failures.

```sh
node scripts/reuse.mjs show verify
```

The tests use disposable directories and blank templates, then clean up. [`tests/offline.test.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/tests/offline.test.mjs#L104)

Check file preservation, invalid flags and discovery. The bundle checker should exit 0.

Verify at the root

```sh
node --test tests/offline.test.mjs
```

## Scope and maintenance

Use offline checks only. Leave keys, settings and project trust untouched. Do not connect to services or invoke business tools. The page uses file states and sample results. A live check needs separate authorization on the target computer. Tool counts depend on access.

Run node --test tests/offline.test.mjs and node scripts/check-okf.mjs from the root. Preserve directory indexes and frontmatter.

Project code uses MIT. Obtain the vendor plugin directly from its publisher.
