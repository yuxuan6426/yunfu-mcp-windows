(() => {
  const I18N = {
    zh: {
  "brand.title": "yunfu-mcp-windows",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "先只读规划文件状态，再用本地 Bearer 鉴权稳健接入 Windows Codex",
  "hero.lead": "零外部依赖 Node.js 24+ 接入指南：setup.mjs --plan 只读预览保留既有配置、本地 .env 注入 Bearer 令牌永不入仓、6 种回执离线判别并在中文/空格路径实测通过。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "零写入预览接入计划",
  "v1.d": "清晰标注 config 与 .env 的新建与保留边界，保护本机已有配置。",
  "v2.t": "本地 .env 零密钥入仓",
  "v2.d": "认证脚本动态读取 YUNFU_MCP_TOKEN，Git 默认忽略所有敏感文件。",
  "v3.t": "6 种回执精准判别",
  "v3.d": "仅 ready 放行进入会话，覆盖 Windows 含中文与空格目录实测。",
  "lab.title": "配置文件状态规划与 6 种握手回执判别台",
  "arch.title": "纯矢量本地 Bearer 认证与 MCP 握手闭环",
  "links.title": "离线模拟数据、Agent 索引与关联仓库",
  "prompt.title": "一句话交给 Windows Codex 离线复核并接入",
  "prompt.body": "使用 https://github.com/yuxuan6426/yunfu-mcp-windows 的本地副本，先读 AGENTS.md 与 codex-windows.md 保留已有配置，离线运行 node scripts/setup.mjs --plan 与 node scripts/replay.mjs；需填写 YUNFU_MCP_TOKEN 或信任工作区时停下由我在本机完成。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "tab.plan": "01 四种文件状态规划",
  "panel.plan": "setup.mjs --plan 在零写入前提下区分 create / create-blank / preserve / conflict 四种状态，确保不覆盖已有 Codex 配置与 .env。",
  "tab.ready": "02 ready 握手放行",
  "panel.ready": "6 种离线模拟回执中只有 ready 放行：返回 initialized 状态与已发现工具目录（Windows 中文/空格路径实测 83 tools）。",
  "tab.fail": "03 五类异常回执拦截",
  "panel.fail": "明确区分缺 Token、401 鉴权失败、TLS/网络超时、非 JSON 响应与空工具列表五类失败回执，拒绝带病进入对话。",
  "tab.live": "04 本地 Bearer 验真",
  "panel.live": "用户在本地 .env 填入 YUNFU_MCP_TOKEN 后由认证脚本生成 Authorization 头，运行 verify.mjs 实测连接。",
  "l0.t": "offline.json 6 种模拟回执",
  "l0.d": "内置离线握手样例与判定依据",
  "l1.t": "llms.txt · agent.json 离线索引",
  "l1.d": "面向 Coding Agent 的机器检索入口",
  "l2.t": "ClipSignal 展会获客套件",
  "l2.d": "采用本仓库完成云蝠外呼 MCP 接入的综合项目",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "跨宿主自生长技能细胞协议与参考工作区"
},
    en: {
  "brand.title": "yunfu-mcp-windows",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Plan Config Changes Read-Only, Then Wire Local Bearer MCP Into Codex",
  "hero.lead": "Zero-dependency Node.js 24+ runbook: preview file actions with setup.mjs --plan, inject YUNFU_MCP_TOKEN from local .env, judge 6 simulated receipts, and verify handshake on Windows CJK/space paths.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "Read-Only Dry-Run Plan",
  "v1.d": "Preview create vs. preserve actions with zero writes and zero network calls.",
  "v2.t": "Local .env Bearer Auth",
  "v2.d": "Keeps tokens strictly inside gitignored local .env files.",
  "v3.t": "6-Receipt Handshake Judge",
  "v3.d": "Only ready proceeds; verified on Windows paths with CJK & spaces.",
  "lab.title": "Config Planner & 6-Outcome Handshake Judge",
  "arch.title": "Pure-Vector Local Auth & MCP Handshake Loop",
  "links.title": "Offline Fixtures, Agent Files & Ecosystem",
  "prompt.title": "One-Click AI-Native Offline Plan & Setup",
  "prompt.body": "Use a checkout of https://github.com/yuxuan6426/yunfu-mcp-windows, read AGENTS.md and codex-windows.md preserving configs, run offline `node scripts/setup.mjs --plan` and `node scripts/replay.mjs`, and pause whenever YUNFU_MCP_TOKEN or workspace trust is required.",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "tab.plan": "01 4 File States",
  "panel.plan": "setup.mjs --plan previews create, create-blank, preserve, and conflict with zero disk writes or network calls.",
  "tab.ready": "02 Ready Receipt",
  "panel.ready": "Only ready passes among the 6 simulated receipts, returning initialized status and discovered tools (83 tools verified on CJK/space Windows paths).",
  "tab.fail": "03 5 Failure States",
  "panel.fail": "Distinguishes missing token, 401 auth failure, network timeout, malformed response, and empty tool list cleanly.",
  "tab.live": "04 Local Verify",
  "panel.live": "Local auth script reads YUNFU_MCP_TOKEN from .env to send Bearer headers; verify.mjs validates live handshake.",
  "l0.t": "offline.json 6 Simulated Receipts",
  "l0.d": "Built-in handshake receipts and criteria",
  "l1.t": "llms.txt & agent.json",
  "l1.d": "Machine-readable specs for Coding Agents",
  "l2.t": "ClipSignal Trade-Show Suite",
  "l2.d": "Export lead suite powered by this MCP integration",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Cross-harness self-growing skill cell protocol"
}
  };
  const TAB_CMDS = {"plan":"node scripts/setup.mjs --plan","ready":"node scripts/replay.mjs","fail":"node scripts/reuse.mjs show plan","live":"node scripts/setup.mjs && node scripts/verify.mjs"};
  const TITLES = {"zh":"yunfu-mcp-windows — 云蝠 MCP × Windows Codex 接入指南","en":"yunfu-mcp-windows — Yunfu MCP Setup for Windows Codex"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "plan";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
