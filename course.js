window.COURSE = {
  "title": [
    "把云蝠 MCP 接入 Windows 上的 Codex",
    "Connect Codex on Windows to Yunfu MCP"
  ],
  "kicker": [
    "本地配置与验收",
    "Local setup and verification"
  ],
  "lead": [
    "第一次安装、换电脑或已有配置时，先弄清哪些文件要建、哪些要保留。按清单接入云蝠，再用握手和工具目录判断 Codex 是否准备就绪。",
    "Set up Yunfu MCP for Codex on a new PC or in an existing workspace. See which files to create or keep, then check the handshake and tool catalog."
  ],
  "heading": [
    "按接入问题找依据",
    "Find the check you need"
  ],
  "search": [
    "查一项操作或回执，复制本地命令，回到说明或源码核对。",
    "Find an operation or result, copy a local command and inspect its source."
  ],
  "placeholder": [
    "试试 合并、握手、83 或 format",
    "Try merge, handshake, 83 or format"
  ],
  "sourceTitle": [
    "接入脚本与实测记录",
    "Scripts and evidence"
  ],
  "source": [
    "初始化和验收程序在 scripts。四份计划和六份模拟回执见 examples/offline.json。2026 年 11 月 21 日的真实握手另见 verification.md。",
    "The scripts directory holds setup and verification code. See examples/offline.json for four plans and six synthetic results. The November 21, 2026 live test is recorded in verification.md."
  ],
  "rights": [
    "本仓代码按 MIT 许可发布。云蝠官方插件请从原渠道取得。",
    "Project code uses MIT. Obtain the vendor plugin directly from its publisher."
  ],
  "limits": [
    "页面只演示文件状态和样例结果。真实连接需在目标电脑上单独授权，工具数量随账户而变。",
    "The page uses file states and sample results. A live check needs separate authorization on the target computer. Tool counts depend on access."
  ],
  "guard": [
    "只做离线检查。不要读取或输出密钥、改动项目配置、授予信任、连接服务或执行业务操作。",
    "Use offline checks only. Leave keys, settings and project trust untouched. Do not connect to services or invoke business tools."
  ],
  "name": "Yunfu MCP",
  "repo": "https://github.com/yuxuan6426/yunfu-mcp-windows",
  "drill": false,
  "first": "plan",
  "runtime": "Node.js 24",
  "docs": [
    "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/README.md",
    "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/index.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "schemaVersion": 1,
  "source": "offline fixtures",
  "plans": [
    {
      "id": "new",
      "expected": {
        "schemaVersion": 1,
        "mode": "plan",
        "network": false,
        "written": false,
        "config": "create",
        "env": "create-blank",
        "credentialsChecked": false,
        "handshake": "not-tested"
      }
    },
    {
      "id": "keep",
      "expected": {
        "schemaVersion": 1,
        "mode": "plan",
        "network": false,
        "written": false,
        "config": "review",
        "env": "preserve",
        "credentialsChecked": false,
        "handshake": "not-tested"
      }
    },
    {
      "id": "missing",
      "expected": {
        "schemaVersion": 1,
        "mode": "plan",
        "network": false,
        "written": false,
        "config": "review",
        "env": "create-blank",
        "credentialsChecked": false,
        "handshake": "not-tested"
      }
    },
    {
      "id": "moved",
      "expected": {
        "schemaVersion": 1,
        "mode": "plan",
        "network": false,
        "written": false,
        "config": "create",
        "env": "preserve",
        "credentialsChecked": false,
        "handshake": "not-tested"
      }
    }
  ],
  "statuses": [
    {
      "id": "server",
      "input": {
        "data": []
      },
      "expected": {
        "ready": false,
        "reason": "server",
        "count": null
      }
    },
    {
      "id": "handshake",
      "input": {
        "data": [
          {
            "name": "saas",
            "serverCapabilities": null,
            "tools": {
              "alpha": {
                "name": "alpha"
              },
              "beta": {
                "name": "beta"
              }
            },
            "toolsError": null
          }
        ]
      },
      "expected": {
        "ready": false,
        "reason": "handshake",
        "count": null
      }
    },
    {
      "id": "discovery",
      "input": {
        "data": [
          {
            "name": "saas",
            "serverCapabilities": {
              "tools": {}
            },
            "tools": {
              "alpha": {
                "name": "alpha"
              },
              "beta": {
                "name": "beta"
              }
            },
            "toolsError": "sample error"
          }
        ]
      },
      "expected": {
        "ready": false,
        "reason": "discovery",
        "count": null
      }
    },
    {
      "id": "format",
      "input": {
        "data": [
          {
            "name": "saas",
            "serverCapabilities": {
              "tools": {}
            },
            "tools": "sample",
            "toolsError": null
          }
        ]
      },
      "expected": {
        "ready": false,
        "reason": "format",
        "count": null
      }
    },
    {
      "id": "empty",
      "input": {
        "data": [
          {
            "name": "saas",
            "serverCapabilities": {
              "tools": {}
            },
            "tools": {},
            "toolsError": null
          }
        ]
      },
      "expected": {
        "ready": false,
        "reason": "empty",
        "count": null
      }
    },
    {
      "id": "ready",
      "input": {
        "data": [
          {
            "name": "saas",
            "serverCapabilities": {
              "tools": {}
            },
            "tools": {
              "alpha": {
                "name": "alpha"
              },
              "beta": {
                "name": "beta"
              }
            },
            "toolsError": null
          }
        ]
      },
      "expected": {
        "ready": true,
        "reason": "ready",
        "count": 2
      }
    }
  ]
};
