window.ENTRIES = [
  {
    "id": "plan",
    "title": "预览要创建和保留的文件",
    "en": "Preview project file changes",
    "path": "scripts/setup.mjs",
    "anchor": "function plan()",
    "tags": [
      "初始化",
      "计划",
      "预览",
      "文件",
      "plan",
      "preview",
      "setup"
    ],
    "evidence": [
      "预览只看文件状态，不读取现有配置或凭据内容。",
      "The preview checks file states without reading existing settings or credentials."
    ],
    "request": [
      "运行只读预览，解释 config 和 env 两项。无需提供任何路径或文件内容。",
      "Run the read-only plan and explain config and env. Omit all local paths and file contents."
    ],
    "expected": [
      "新项目返回 create 与 create-blank。written 和 credentialsChecked 均为 false。",
      "New projects return create and create-blank. Both written and credentialsChecked are false."
    ],
    "command": "node scripts/setup.mjs --plan",
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/setup.mjs#L43",
    "lookup": "node scripts/reuse.mjs show plan"
  },
  {
    "id": "merge",
    "title": "保留已有设置并检查合并点",
    "en": "Review a merge without replacing local settings",
    "path": "codex-windows.md",
    "anchor": "遇到不同的现有配置时",
    "tags": [
      "合并",
      "冲突",
      "merge",
      "review",
      "config",
      "toml"
    ],
    "evidence": [
      "生成的配置段随项目位置而变。配置有差异时初始化会停止。",
      "A generated TOML snippet depends on the project location. Setup stops on a conflict."
    ],
    "request": [
      "阅读安装说明，解释如何在不覆盖旧配置的情况下审阅 saas 段，只返回步骤。",
      "Read the instructions and explain how to review the saas entry while preserving existing settings. Return steps only."
    ],
    "expected": [
      "保留已有配置和 .env。确认只存在一个正确的项目级 saas 段。",
      "Keep existing settings and .env. Review one project-local saas entry."
    ],
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/codex-windows.md#L50",
    "lookup": "node scripts/reuse.mjs show merge",
    "command": "node scripts/reuse.mjs show merge"
  },
  {
    "id": "discovery",
    "title": "区分握手、工具发现和空目录",
    "en": "Separate initialization from tool discovery",
    "path": "scripts/discovery.mjs",
    "anchor": "export function discovery",
    "tags": [
      "握手",
      "发现",
      "空目录",
      "discovery",
      "empty",
      "format",
      "server",
      "handshake",
      "ready"
    ],
    "evidence": [
      "判定函数分别检查目标服务、能力对象、发现错误和工具结构。",
      "The classifier checks the selected server, capabilities, discovery errors and tool structure."
    ],
    "request": [
      "回放内置六个模拟案例，列出原因与工具数，标清验证范围。",
      "Replay all six fixtures. Report the reasons, counts and scope."
    ],
    "expected": [
      "仅 ready 返回 2，其他五种 count 为 null。未与平台握手。",
      "Only ready returns 2. The other five counts are null. No live handshake occurs."
    ],
    "command": "node scripts/replay.mjs",
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/discovery.mjs#L6",
    "lookup": "node scripts/reuse.mjs show discovery"
  },
  {
    "id": "stop",
    "title": "定位登录与配置问题",
    "en": "Locate setup and sign-in issues",
    "path": "troubleshooting.md",
    "anchor": "| Codex 找不到",
    "tags": [
      "授权",
      "凭据",
      "信任",
      "401",
      "403",
      "trust",
      "configuration",
      "credential"
    ],
    "evidence": [
      "先区分配置加载、认证和发现阶段。已有地址记录带有日期。",
      "Distinguish setup, authentication and discovery. Endpoint observations are dated."
    ],
    "request": [
      "根据排障表解释找不到 saas 和提示填写凭据的区别。只读公开说明。",
      "Use the public guide to distinguish a missing saas server from a missing credential."
    ],
    "expected": [
      "配置问题先核对项目和信任范围，凭据由用户在本机管理。",
      "Check the project and trust scope for configuration issues. The user manages credentials locally."
    ],
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/troubleshooting.md#L15",
    "lookup": "node scripts/reuse.mjs show stop",
    "command": "node scripts/reuse.mjs show stop"
  },
  {
    "id": "history",
    "title": "核对 83 个工具的出处",
    "en": "Trace the observation of 83 tools",
    "path": "verification.md",
    "anchor": "## 2026-11-21 历史验收",
    "tags": [
      "历史",
      "83",
      "日期",
      "evidence",
      "tools",
      "history"
    ],
    "evidence": [
      "原始记录覆盖两个 Windows 路径，工具数量取决于当时的账户。",
      "The historical test covered two Windows paths. The tool count belonged to that account."
    ],
    "request": [
      "说明历史记录与本轮回放的日期、环境、证据和限制。",
      "Compare dates, environments, evidence and limitations for the live record and offline replay."
    ],
    "expected": [
      "83 是 2026 年 11 月 21 日的观测值。离线样例不代表当前服务状态。",
      "83 was observed on November 21, 2026. The fixtures cannot establish current service status."
    ],
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/verification.md#L31",
    "lookup": "node scripts/reuse.mjs show history",
    "command": "node scripts/reuse.mjs show history"
  },
  {
    "id": "verify",
    "title": "复跑离线回归和文档检查",
    "en": "Repeat offline tests and check the knowledge bundle",
    "path": "tests/offline.test.mjs",
    "anchor": "help and incorrect arguments",
    "tags": [
      "回归",
      "测试",
      "check",
      "offline",
      "test",
      "okf"
    ],
    "evidence": [
      "自动测试使用临时目录和空白模板，结束后清理。",
      "The tests use disposable directories and blank templates, then clean up."
    ],
    "request": [
      "只运行离线测试和 node scripts/check-okf.mjs，报告数量和失败项。",
      "Run only the offline suite and node scripts/check-okf.mjs. Report totals and failures."
    ],
    "expected": [
      "检查文件保留、错误参数和回执判定，知识包检查应返回 0。",
      "Check file preservation, invalid flags and discovery. The bundle checker should exit 0."
    ],
    "command": "node --test tests/offline.test.mjs",
    "url": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/tests/offline.test.mjs#L104",
    "lookup": "node scripts/reuse.mjs show verify"
  }
];
