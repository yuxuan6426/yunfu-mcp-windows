"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const yuData=window.PRODUCT_DATA;
const yuInputs={config:false,env:false};
let yuCase=yuData.statuses.some(c=>c.id===loc.searchParams.get("sample"))?loc.searchParams.get("sample"):"handshake";
const yuFileKeys=Array.from(document.querySelectorAll("[data-field]"));
const yuCaseKeys=Array.from(document.querySelectorAll("[data-ycase]"));
function yuPlan(){
 const {config,env}=yuInputs;
 const record=yuData.plans.find(row=>(row.expected.config==="review")===config&&(row.expected.env==="preserve")===env);
 const index=yuData.plans.indexOf(record);
 for(const btn of yuFileKeys)toggle(btn,yuInputs[btn.dataset.field]===!!Number(btn.dataset.flag));
 msg("yuNo","0"+(index+1));
 $("cfgPin").classList.toggle("on",config);$("envPin").classList.toggle("on",env);
 const title=pair([
  ["从空白项目开始","Start from a fresh checkout"],
  ["保留两份文件，先审阅配置","Keep both files and review settings"],
  ["核对配置，再补凭据文件","Review settings and add the missing file"],
  ["沿用凭据文件，补项目配置","Keep the credential file and add settings"]
 ][index]);
 const steps=[
  config?t("保留 .codex/config.toml。在本机预览 saas 段，只合并必要的变更。","Keep .codex/config.toml. Preview the saas entry on the PC and merge only necessary changes."):t("获得写入许可后，为当前路径生成 .codex/config.toml。","With permission to write, generate .codex/config.toml for the current location."),
  env?t("保留 .env。请用户在本机确认是否已填写凭据。","Keep .env. Ask the user to check the entry locally."):t("用空白模板创建 .env，交给用户在本机填写密钥。","Create .env from the blank template. The user fills in the key locally."),
  t("用户确认项目可信并同意连接后，再验证握手和工具数量。","After the user reviews trust and approves a connection, verify the handshake and tool count.")
 ];
 msg("yuAction",title);$("yuChecklist").replaceChildren();
 for(const step of steps)add($("yuChecklist"),"li",step);
 msg("yuJson",JSON.stringify(record.expected,null,2));
 const state=flag=>flag?t("已有","present"):t("还没有","missing");
 const markdown=[
   "# Yunfu MCP · Windows / Codex", "", "## "+title,"",
   "- .codex/config.toml — "+state(config),"- .env — "+state(env),"",
   t("以下按所选状态演练。未检查目标电脑，未验证凭据或连接。","Rehearsal based on the selected file states. No device, credentials or connection were checked."),"",
   t("先在项目根目录运行只读检查。","Start at the project root with the read-only check."),"",
   "```powershell","node scripts/setup.mjs --plan","```","",
   ...steps.map(step=>"- [ ] "+step),"",
   t("本机验收记录","Record on the target PC"),"",
   "- [ ] "+t("工作区已由用户审阅","Workspace reviewed by user"),
   "- "+t("握手结果","Handshake")+" ______",
   "- "+t("工具数量","Tool count")+" ______",
   "- "+t("待办事项","Next steps")+" ______","",
   t("只交接状态和数量。请勿附上密钥、配置文件、原始回执或客户资料。通话和短信需要另行授权。","Share status and counts only. Omit keys, configuration files, raw results and customer data. Calls and messages require separate approval."),"",
   c.repo+"/blob/main/"+t("codex-windows.md","README.en.md"),""
 ].join("\n");
 $("yuCopy").onclick=()=>take(markdown);
 $("yuSave").onclick=()=>{
   const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob([markdown],{type:"text/markdown;charset=utf-8"}));a.download="yunfu-checklist-"+record.id+".md";
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);
 };
}
function yuJudge(){
 for(const row of yuCaseKeys)toggle(row,row.dataset.ycase===yuCase);
 const record=yuData.statuses.find(r=>r.id===yuCase);
 const copy={
   server:[0,"0 × saas",["没找到目标服务","The target server is missing"],["样例没有返回名为 saas 的服务，握手和工具数量都无从判断。","The sample has no saas server. There is no basis for a handshake verdict or a count."],["核对项目目录、配置段和工作区信任。","Check the project directory, the server entry and workspace trust."]],
   handshake:[1,"null",["有两个名字，仍缺握手证据","Two names, no handshake evidence"],["样例中有 alpha 和 beta，但 serverCapabilities 为空。从这个目录推不出当前连接已经初始化。","The sample lists alpha and beta, yet serverCapabilities is null. Those names alone cannot establish a live connection."],["检查项目是否获准连接，确认凭据来源，再复核初始化状态。","Review permission to connect and the credential source, then check initialization again."]],
   discovery:[2,"toolsError",["握手完成，工具发现报错","Connected, discovery reported an error"],["能力信息存在，工具发现却报告错误。这次目录不能作为可用工具清单。","Capabilities are present, but discovery returned an error. The catalog cannot be counted as available."],["先定位发现阶段的错误，保留原配置。","Investigate the discovery error and keep current settings."]],
   format:[3,"string",["目录格式与约定不符","The catalog has the wrong shape"],["示例把 tools 写成了字符串。逐字符计数看起来有结果，实际没有一条可用的工具记录。","Here tools is a string. Counting its characters would produce a number without a single usable tool record."],["对照客户端版本与协议，检查工具映射。","Check the client version, protocol and tools map."]],
   empty:[3,"{ }",["连接建立，目录仍为空","Connected with an empty catalog"],["这份样例有握手证据，返回的工具表却为空。验收程序会停在目录检查。","Initialization is documented, but the tools map is empty. The check stops at the catalog."],["核对账号权限及该服务实际开放的工具。","Review account access and which tools the service exposes."]],
   ready:[4,"2",["两项示例工具通过判定","Two sample tools pass the check"],["saas、握手能力和工具发现状态都符合要求。合成目录中的 alpha 和 beta 可以计数。","The saas record, capabilities and discovery status pass. The synthetic alpha and beta entries can be counted."],["记录结果和数量。当前演练没有连接服务或执行操作。","Record the result and count. This rehearsal has made no connection and invoked no tools."]]
 };
 const [stop,detail,name,why,next]=copy[yuCase];
 const stages=[
  [t("匹配服务","Match server"),"saas"],
  [t("握手证据","Handshake"),"capabilities"],
  [t("工具发现","Discovery"),t("无错误","No error")],
  [t("工具目录","Catalog"),"2"]
 ];
 const box=$("yuSteps");box.replaceChildren();
 stages.forEach(([label,normal],i)=>{
   const row=add(box,"li","",i<stop?"yes":i===stop?"stop":"skip-stage");
   add(row,"i",i<stop?"✓":i===stop?"!":"–").setAttribute("aria-hidden","true");
   add(row,"span",label);
   add(row,"strong",i<stop?normal:i===stop?detail:t("未评估","Not assessed"));
 });
 msg("yuReason",record.expected.reason+"　/　"+(record.expected.ready?t("模拟通过","Sample passed"):t("暂停验收","Check paused")));
 msg("yuReceipt",JSON.stringify(record,null,2));msg("yuName",pair(name));msg("yuWhy",pair(why));msg("yuNext",pair(next));
}
for(const btn of yuFileKeys)btn.onclick=()=>{yuInputs[btn.dataset.field]=!!Number(btn.dataset.flag);yuPlan()};
for(const btn of yuCaseKeys)btn.onclick=()=>{yuCase=btn.dataset.ycase;loc.searchParams.set("sample",yuCase);yuJudge();sync()};
$("yuLocal").onclick=()=>take($("yuCode").textContent.split("\n").slice(-2).join("\n"));
$("yuFull").onclick=()=>take($("yuCode").textContent);
function product(){
 yuPlan();yuJudge();
 link($("yuInstall"),c.repo+"/blob/main/"+t("codex-windows.md","README.en.md"),t("读安装指引 ↗","Read the setup guide ↗"));
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
