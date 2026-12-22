---
type: "Runbook"
title: "云蝠 MCP 离线检索"
description: "按任务复核配置预览、离线回放与实测依据。"
tags: ["MCP", "Codex", "Windows"]
---

# yunfu-mcp-windows · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/yunfu-mcp-windows/) · [JSON](../agent.json)

初始化和验收程序在 scripts。四份计划和六份模拟回执见 examples/offline.json。2026 年 11 月 21 日的真实握手另见 verification.md。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 24

```sh
node scripts/reuse.mjs list
node scripts/reuse.mjs search plan
node scripts/reuse.mjs show plan
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## plan · 预览要创建和保留的文件

运行只读预览，解释 config 和 env 两项。无需提供任何路径或文件内容。

```sh
node scripts/reuse.mjs show plan
```

预览只看文件状态，不读取现有配置或凭据内容。 [`scripts/setup.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/setup.mjs#L43)

新项目返回 create 与 create-blank。written 和 credentialsChecked 均为 false。

在根目录复核

```sh
node scripts/setup.mjs --plan
```


## merge · 保留已有设置并检查合并点

阅读安装说明，解释如何在不覆盖旧配置的情况下审阅 saas 段，只返回步骤。

```sh
node scripts/reuse.mjs show merge
```

生成的配置段随项目位置而变。配置有差异时初始化会停止。 [`codex-windows.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/codex-windows.md#L50)

保留已有配置和 .env。确认只存在一个正确的项目级 saas 段。


## discovery · 区分握手、工具发现和空目录

回放内置六个模拟案例，列出原因与工具数，标清验证范围。

```sh
node scripts/reuse.mjs show discovery
```

判定函数分别检查目标服务、能力对象、发现错误和工具结构。 [`scripts/discovery.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/scripts/discovery.mjs#L6)

仅 ready 返回 2，其他五种 count 为 null。未与平台握手。

在根目录复核

```sh
node scripts/replay.mjs
```


## stop · 定位登录与配置问题

根据排障表解释找不到 saas 和提示填写凭据的区别。只读公开说明。

```sh
node scripts/reuse.mjs show stop
```

先区分配置加载、认证和发现阶段。已有地址记录带有日期。 [`troubleshooting.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/troubleshooting.md#L15)

配置问题先核对项目和信任范围，凭据由用户在本机管理。


## history · 核对 83 个工具的出处

说明历史记录与本轮回放的日期、环境、证据和限制。

```sh
node scripts/reuse.mjs show history
```

原始记录覆盖两个 Windows 路径，工具数量取决于当时的账户。 [`verification.md`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/verification.md#L31)

83 是 2026 年 11 月 21 日的观测值。离线样例不代表当前服务状态。


## verify · 复跑离线回归和文档检查

只运行离线测试和 node scripts/check-okf.mjs，报告数量和失败项。

```sh
node scripts/reuse.mjs show verify
```

自动测试使用临时目录和空白模板，结束后清理。 [`tests/offline.test.mjs`](https://github.com/yuxuan6426/yunfu-mcp-windows/blob/main/tests/offline.test.mjs#L104)

检查文件保留、错误参数和回执判定，知识包检查应返回 0。

在根目录复核

```sh
node --test tests/offline.test.mjs
```

## 使用范围与维护

只做离线检查。不要读取或输出密钥、改动项目配置、授予信任、连接服务或执行业务操作。 页面只演示文件状态和样例结果。真实连接需在目标电脑上单独授权，工具数量随账户而变。

在仓库根目录运行 node --test tests/offline.test.mjs 和 node scripts/check-okf.mjs。保留目录索引和文档头。

本仓代码按 MIT 许可发布。云蝠官方插件请从原渠道取得。
