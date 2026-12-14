# Bloom++ 功能文档

基线：Bloom++ v1.4.117（`main` @ `af4ae15`，2026-09-28）。参照：Void++ `dev`（grok.com，约 49 个插件）。

本文件是净室重写的规格：描述 Bloom++ 对用户**做什么**、**存什么**、**在哪些条件下生效**，以及 2026-09 ChatGPT 改版后宿主页面的已知结构。实现细节只在它们是用户可见行为或踩坑约束时才写进来。

---

## 1. 产品概况

| 项 | 值 |
| --- | --- |
| 名称 | Bloom++（仓库 `Bloom`，包名 `bloompp`，全局 `window.Bloom`，CSS 前缀 `bloom-`） |
| 形态 | 单个油猴脚本（Tampermonkey / Violentmonkey），GPL-3.0-or-later |
| 目标站点 | `https://chatgpt.com/*`、`https://*.chatgpt.com/*`、`https://chat.openai.com/*`，只匹配官方站点 |
| 运行时机 | `@run-at document-idle`，只在顶层窗口运行（`window === window.top`） |
| 权限 | `GM_addStyle` `GM_setClipboard` `GM_registerMenuCommand` `GM_notification` `GM_xmlhttpRequest`；`@connect raw.githubusercontent.com`、`cdn.jsdelivr.net` |
| 版本号 | `@version X.Y.Z`，只写数字，和 `package.json` 完全一致；新版本必须严格大于 `v2` 上已发布版本。不能加日期或 `v` 前缀：Violentmonkey 按 `.` 切开后逐段 `parseInt`，`[20260929] v2.0.36` 的第一段读成 0，等于 0.0.36，于是 `main` 上的 `[20260928] v1.4.117`（0.4.117）被当成更新，自动更新把 2.x 换回了 1.4.117（F-22，2.0.37 修；`check:update-urls` 和发布流程都要求纯数字）。 |
| 更新地址 | `@updateURL` / `@downloadURL` = `raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/userscript/Bloom.update5.user.js`；构建同时写 `Bloom.user.js`、`Bloom.latest.user.js`、`Bloom.update.user.js`、`Bloom.update2.user.js`、`Bloom.update3.user.js`、`Bloom.update4.user.js`（Fastly 缓存卡旧版时换文件名，旧文件继续写，旧安装从旧文件升到 2.x 后改走 update5）。2.0.38 起从 update4 换到 update5：update4 在 `main` 上是 1.4.117，Violentmonkey 右键/长按「更新」是强制更新（`force`，不比版本，直接下载 `@downloadURL`），所以只要地址指向 update4，2.x 就可能被装回 1.4.117；update5 只有 2.x 构建写过，合并前请求它是 404（「获取更新信息失败」，不会降级），合并后正常更新（F-22） |
| 发布 | 推到 `v2` 后需要同名 tag `vX.Y.Z` 与 GitHub Release（附 `Bloom.latest.user.js`），CI `release-userscript.yml` 缺 tag 时自动补 |

与 Void++ 的关系：沿用 Void++ 的插件模型（`definePlugin`、`definePluginSettings`、PluginManager、SettingsStore、`registerStyle`、设置面板卡片布局），但 ChatGPT 没有 Grok 的 turbopack 模块，不能打补丁、不能读 Zustand store，所以 Bloom++ 全部通过 **DOM + 网络旁路（fetch 包装）** 实现。

---

## 2. 宿主层（所有插件共享的能力）

### 2.1 启动阶段

| 阶段 | 触发 | 用途 |
| --- | --- | --- |
| `Init` | 脚本执行、设置加载完成后立即 | 纯 CSS 插件（隐藏类、宽度、透明度、模糊），越早越好，避免闪一下原样 |
| `DOMContentLoaded` | DOM 就绪 | 无（ChatStateFavicons 改到 HostReady，水合前不碰 `<head>` 里的图标链接） |
| `HostReady` | React 已水合 `<body>`（读 `__reactFiber$` 标记），最长 8 秒兜底；不等 DOMContentLoaded（chatgpt.com 流式输出 HTML，实测 DOMContentLoaded 比水合晚约 2 秒、比首屏晚约 4 秒） | 所有会往 `<body>` 里插节点的插件、设置入口 |

硬约束（历史卡死教训）：
- chatgpt.com 用 `hydrateRoot(document)`。水合结束前不要往 `<body>` 里插节点；任何时候都**不要**给 `<html>` 挂子节点，水合前也不要往 `<head>` 插节点：样式走 `document.adoptedStyleSheets`（不支持时才在解析完后放 `<style>`），UI 只进 `<body>`。往 React 还没水合的元素里（或它前面）插节点，React 19 会报 #418 并把整个根改为客户端重渲染：`<html>` 上的属性被清掉（暗色先变亮再变暗），侧栏内容先出现再被重建。所以每次往宿主元素里插节点前都先查 `isHydrated(el)`，没水合就跳过，等下一次 DOM 变化再试。
- 不要删除 React 管的节点（例如官方 favicon `<link>`），React 会补回，再删再补 → 死循环卡死。
- 观察回调里不要同步改 DOM 然后又触发自己；写入必须幂等（值相同就不写），并合并到下一帧。
- 账号区的身份标记（`data-bloom-profile-*`、`data-bloom-menu-*`）只是属性，生产版 React 水合时不比对属性，所以 `<body>` 一出现就开始打标记，隐藏名字、直播模式模糊从首屏起就生效，不等 HostReady。
- 水合检测失败也必须触发 `HostReady`，默认开启的插件不能“死掉”。
- 同一页面出现第二个实例（重复安装）时替换 `window.Bloom` 并正常初始化，不能静默跳过。

### 2.2 设置存储

- 存储键 `BloomSettings`，**不能改名**。结构：`{ plugins: { [插件名]: { enabled?: boolean, ...设置项 } } }`。
- 只存在 `localStorage`，不用 GM 存储和 IndexedDB，以便在 AdGuard 这类不支持 `GM_addValueChangeListener` 的管理器里同样可用。2.0.74 及以前同时写 GM、IndexedDB（库 `bloompp`，表 `kv`）和 `localStorage` 三处，`localStorage` 一直有完整副本，所以 2.0.75 直接读它；启动时删掉旧的 `bloompp` 库。
- 多个标签页共用这份设置，每次保存都写整份。所以每个标签页都要跟上别的标签页的保存：监听 `localStorage` 的 `storage` 事件，把收到的整份逐键合并进内存，并对变了的键触发设置变更。本标签页改了、还没存盘的键不被覆盖。2.0.39 及以前各标签页只拿启动时读到的旧副本整份覆盖，一个标签页里拖好的按钮位置、改的开关，会被另一个标签页的任何一次保存（例如 GreetingCustomizer 换问候语、RecentTopics 记访问）改回去（F-24，2.0.40 修）。
- 读取时三处都读，取“内容最丰富”的一份为主（按设置项数量和数组/对象长度打分，`enabled` 不计分），其余只补缺的键；较薄的一份里的 `enabled:false` 不能盖住较厚的一份。
- 启动过程不落盘，只有用户真正改了设置才写。例外是下面两项启动整理，各自只在确实有变化时写一次（2.0.93）：
  - 删掉已经不在插件列表里的插件留下的整行设置（改名或删掉的插件），日志记一条 `Dropped settings of removed plugins`。网页版和 ChatGPT.app（`app://` 源）的 `localStorage` 是分开的，各按自己构建的插件列表清理。
  - `plugins.Settings.knownPlugins: { [插件名]: 首次见到的毫秒时间戳 }`，只记可见、非必需的插件。第一次没有这个键时全部记成 0（老用户升级后不会把已有插件都标成新的），以后新出现的插件记当前时间。
- 缺 `enabled` 时取插件的 `enabledByDefault`；不要在启动时替用户写 `enabled`。
- 旧版本残留的 `store.appearance` 忽略即可，不清理。

### 2.3 路由与会话

- 当前会话 id 只看 pathname 里的 `/c/{id}`（含 `/g/{gizmo}/c/{id}`）。`/` 和 `/g/{gizmo}`（无 `/c/`）是“草稿落地页”。
- ChatGPT.app 的地址一直是 `app://-/index.html`，没有 `/c/{id}`。会话 id 先看侧栏选中行的 `data-app-action-sidebar-thread-id`；侧栏收起后这些行会卸掉，就改读输入框上的 `data-above-composer-conversation-id`（2.0.129）。`local:{uuid}` 与裸 uuid 视为同一会话，避免收起侧栏时被当成离开对话。侧栏里还有会话行、但没有一行是选中的，是官方首页 / New chat / 项目新对话壳（地址仍是 `app://-/index.html`）：不要把输入框上残留的上一会话 id 当成当前会话，否则 RecentTopics 的 Ctrl+` 会以为已经在那个会话里而直接 return（2.1.4）。两处都没有 id，或属于这种未选中行的首页壳，才是首页。
- ChatGPT.app 有时把多条用户消息挂在同一个 `history-content:turn:{id}` 下，用户气泡又没有自己的 `data-message-id`。Bloom 给同一包装里的后续用户消息加上 `#1`、`#2` 后缀，避免加星、目录刻度和时间戳共用一个 id（2.0.130）。
- 第一条消息发出后 URL 从 `/` 或 `/g/…` 变成 `/c/{新id}`：这是**同一次对话的迁移**，不是切会话（状态、队列、计时都要跟过去）。
- 点另一条 Recents、点 New chat：这是**真切会话**，离开时正在生成的回复不算“完成”（不响通知、不画完成图标、不发队列）。
- 新对话第一条消息：URL 先变成 `/c/local-{uuid}`（本地占位，按草稿处理），拿到真实 id 后再变成 `/c/{id}`；只有后一步才是迁移。
- 临时聊天：`?temporary-chat=true`；发出第一条后变成 `/c/{id}?temporary-chat=true`。RecentTopics 不记录临时聊天。GPT 页面（`/g/…`）上 ChatGPT 会忽略这个参数，那里没有临时聊天。

### 2.4 生成状态（流式）

插件共同依赖一个宿主状态机，事件：
- `rise`：本页开始生成。
- `fall`：本页生成结束，附 `userStopped`（用户点了 Stop）、`error`（网络/服务错误）、`conversationId`。
- `context`：会话上下文变化（附 prev/next，插件自行判断是迁移还是切换）。
- `tick`：周期性状态快照（隐藏标签页也要跑：Chrome 在后台不跑 rAF，后台超过约 5 分钟后普通定时器每分钟才醒一次，所以用 Worker 计时，并在页面 DOM 变化时直接重新判定）。

判定来源：
1. 网络：生成请求 `POST /backend-api/f/conversation`（旧路径 `/backend-api/conversation`）一开始即生成中；响应出错或 SSE 里有 `error` 即 `error`。`/conversation/init`、`/prepare` 不是生成。2026-09 实测：这个请求只是“接力”流（`stream_handoff`、`resume_sse_endpoint`、`subscribe_ws_topic` 等事件后 `[DONE]`，约 1.6 秒后被页面中止），真正的回复走 WebSocket，所以接力流结束或被中止都不算结束，也不算用户中止，只在 DOM 还没显示过这条回复时保持 5 秒“生成中”等 DOM 接手；短回复（如 Instant）接力流常在 DOM 结束的同时才结束，这时不再保持，否则“完成”会晚约 5 秒。
2. DOM（新版的主判据）：输入框 form 内可见的 Stop 按钮（新版 aria-label 就是 `Stop`，无 `data-testid`），回合内的 `span[role=status][aria-busy=true]`（sr-only “ChatGPT is responding”）。全局的 `aria-busy` 不能用：rail 的头像按钮常驻 `aria-busy="true"`。
3. 用户点 Stop → `userStopped`。只有点了 Stop 才算中止。

规则：离开生成中的会话不算完成；迁移（`/` → `/c/{id}`）不打断；下降沿要稳定一小段时间再确认，避免闪断误报。

完成延迟（已知限制）：Stop 消失后要安静 400 ms 才判定结束，判定跑在 250 ms 一次的计时和 DOM 变化上。前台实测 0.7–1.0 秒。后台标签页里 DOM 变化回调要等下一次被节流的计时器（Chrome 把后台定时器对齐到整秒），实测 0.7–1.6 秒（2.0.23，后台 10–13 分钟）。提示音、完成图标和队列发送仍在同一刻触发。要稳定低于 1 秒只能靠不受节流的时钟技巧（如 Web Audio 或 MessageChannel 忙等），代价和风险都不值得，所以不做。

### 2.5 网络旁路（harvest）

- 只包一次 `unsafeWindow.fetch`，一律 `response.clone()` 读取，绝不消费页面自己的响应体，也不改请求参数（例如不改 `num_turns`）。
- 采集：会话标题、每条消息的 `create_time`、会话主链（`mapping` 从 `current_node` 回溯到根的 user/assistant 消息）。来源：`GET /backend-api/conversation/{id}`（`mapping` + `current_node`）、窗口化的 `GET /backend-api/conversations/{id}?num_turns=`（`messages: [...]` 数组，按顺序排列）、生成 SSE。
- 不轮询 `/backend-api/conversations` 列表，不为了插件额外去拉会话详情，不要更早的分页。
- 插件订阅宿主事件，不允许自己再包 `fetch`。

### 2.6 输入框

- 读草稿：忽略 `contenteditable=false` 的芯片、提及按钮、零宽字符；只有芯片没有文字 = 空。
- 写草稿：统一的写入函数（`execCommand("insertText")` + `InputEvent`，textarea 则写 `value` 再派 `input`），任何插件都不直接写 `innerHTML`。
- 找 Send / Stop 按钮：`data-testid` 优先（`send-button`、`stop-button`、`composer-submit-button`），其次 aria-label（中英文，含新版的精确 `Send` / `Stop`），限定在输入框 form 内。

### 2.7 主题

- 跟随 chatgpt.com 自己的主题，不跟系统：`html[data-theme="dark|light"]`（2026-09 新壳）、`html.dark` / `html.light`（旧壳），再退到 `color-scheme` 计算值。
- Bloom++ 自己的面板从页面复制设计 token（新壳是 `--color-text-primary` 等 `--color-*` 前缀，旧壳是 `--text-primary`、`--main-surface-primary`、`--bg-primary`、`--border-*`），缺的用内置的官方色值兜底。
- 焦点、可见性、系统配色变化时重新取色。

### 2.8 页内提示条（`@api/Notices`）

- `showNotice({ key?, title, message?, type?, action?, onClick?, onClose?, duration? })` 在页面右下角弹一张卡片，返回 key；`closeNotice(key)` 关掉，`hasNotice(key)` 查是否还在。
- `type`：`info`（默认）/ `success` / `warning` / `error`，只影响左侧图标和颜色；`error` 用 `role=alert`，其余 `role=status`。
- 标题一行，`message` 是副标题，最多三行。`action` 是右侧一个按钮，点了先执行再关闭。给了 `onClick` 时整张卡片可点，点了执行后关闭。右上角 × 关闭。任何方式关掉（含到时、被挤掉、`closeNotice`）都调一次 `onClose`。
- `duration` 毫秒，默认 6000；`0` 表示一直留着直到用户关闭。指针悬停时暂停计时，移开后接着计剩下的时间。
- 同一个 `key` 再次 `showNotice` 时原地替换内容并重新计时，不叠第二张。最多同时 4 张，超出时关掉最早的。
- 卡片挂在 `<body>` 里的 `[data-bloom="notices"]` 容器，`<body>` 没水合（规则 2）时不显示。热替换时随 Bloom 的其他界面一起清掉。

### 2.9 页面锚点自检

ChatGPT 改版后插件常常静默失效，自检让这种情况在设置面板里看得见。

- 网页版（`host/landmarks.ts`）每 2 秒检查三类锚点，只在适用的页面上检查，同一类连续缺 10 秒才判定缺失，找到就立即恢复。后台标签页不检查，并重新计时：
  - 会话消息 `Sel.turn`（只在 `/c/{id}` 页）：BetterNavigator、BetterQuotes、MessageTimestamps、StarChats、UserQuotes。
  - 输入框 `Sel.composerInput`（首页、项目首页、会话页）：ComposerOpacity、Continue、InputHistory、PromptQueue。
  - 侧栏（新壳滚动区或 rail、旧壳侧栏或 rail，只在窗口宽度 ≥ 1024 px 时）：CustomSidebarIdentity、NoSidebarIdentity、SidebarIdentityOpacity。
- 网页版只报告，不停用插件，因为首页等页面本来就没有这些锚点，反复停启会丢插件状态。ChatGPT.app（`app/host/landmarks.ts`）照旧在锚点缺失时暂停插件、找回时恢复，同时报告。
- 报告的结果在设置面板的插件卡片上显示（见第 3 节），只对已开启的插件报告。
- 网页版第一次发现缺失时弹一张 `warning` 提示条（`duration: 0`），列出受影响的插件。同一版本、同一组插件只弹一次，记在 `plugins.Settings.landmarkNotice`（`版本|插件名,…`）。不发请求。

---

## 3. 设置入口与设置面板（核心插件 `Settings`，必需，面板里有卡片但不能关，同 Void++）

入口：
- 侧栏账号区上方一行 **Bloom++**（花形图标 + 文字），点开/关设置面板。**默认常显**（`showSidebarEntry`，默认真）：账号区上方一直挂花形入口。指针移到账号区才出现是可选项（`showSidebarEntryOnHover`，默认假；无延迟、无淡入）。展开侧栏里指针在整个账号区（footer，入口也在里面）内就一直显示；rail 和旧壳里指针在入口或它后面的账号行上时显示。离开后 0.2 s 才隐藏（`transition: display 0s 0.2s allow-discrete`），让指针能越过入口和账号行之间的空隙。入口平时 `pointer-events: none`，不挡最后一条会话；一旦账号行或入口自己被悬停，整条入口（不只是胶囊）接住指针，胶囊底下还有 0.35rem 的桥叠进账号行，从账号行斜向移到靠左或靠右的胶囊时入口不会先关掉。同一个账号区里有菜单打开时（`button[aria-haspopup=menu][aria-expanded=true]`，比如账号菜单），悬停入口立即隐藏，否则它会从菜单底边下面露出约 6 px；账号菜单里的 Bloom++ 入口由 `showAccountMenuEntry` 控制，默认关。悬停出现的入口不占布局：用 CSS 锚点定位（`position-anchor`）贴在账号按钮上方。锚点是展开侧栏里盖住整行的账号菜单按钮（`[data-bloom-profile]` 旁边的 `button[aria-haspopup=menu]`），rail 和旧壳里是带 `[data-bloom-profile]` 的按钮本身；入口的父元素设 `anchor-scope`，展开侧栏和 rail 各找各的。入口 `bottom: anchor(top)`，与账号行之间没有空隙，横向铺满账号行（`left/right: anchor(...)`），里面的按钮是带面板底色和阴影的小胶囊，盖住列表最下面一点；侧栏和滚动区的高度不变，滚动条不跳。入口 `z-index: 30`：展开侧栏的 footer（`absolute bottom-0 z-20`）自成层叠上下文，顶边有一条 `z-10` 的分隔线（`border-t-hairline`），正好横穿胶囊下部；2.0.33 用 `z-index: 1`，这条线露在胶囊上（2.0.35 修）。2.0.28 里入口在文档流里，出现和消失会让滚动区高度来回变。2.0.31 改用静态位置加 `translateY(-100%)`，实机上入口和账号行之间留了约 11 px 空隙；rail 是 flex 容器，静态位置落在 rail 顶部，入口被移到屏幕外（F-20）。展开侧栏和旧壳里可以按住胶囊左右拖动：位移小于 4 px 算点击，照常打开面板；超过就算拖动，松手（`pointerup`，或指针捕获丢失 `lostpointercapture`）时保存位置，不打开面板。2.0.33–2.0.35 只在 `lostpointercapture` 时保存，脚本派发的指针事件不会释放捕获，位置没存下，刷新后回到右边（F-21，2.0.36 修）。位置存成 0–1 的比例 `entryPosition`（0 靠左，1 靠右，默认 1），按钮用 `left: x·100%` 加 `translateX(-x·100%)` 定位，所以侧栏宽度变了也不会越界。Settings 卡片里有 “Reset position” 按钮，恢复到靠右。rail 里固定居中，不能拖。`showSidebarEntry` 常显时入口仍在文档流里（ChatGPT.app 的 rail 用绝对定位叠在账号区上方，不是 flex 兄弟，头像不位移。`bottom` 取账号槽实际高度，这样官方在头像上方叠「Update available」/「有可用更新」时入口仍贴在整叠上方，不会挡住更新按钮）。`showSidebarEntry`（默认真）打开后一直显示；侧栏两项都关则不挂侧栏入口。`showSidebarEntry`、`showSidebarEntryOnHover`、`showAccountMenuEntry` 至少一项为真：关掉最后一项时开关保持打开（或把刚关的那项写回真）。改动即时生效。展开侧栏和收起的窄 rail 两处都放；窄 rail 里只显示图标。rail 第一个子元素是铺满整条的 `button[aria-label="Show sidebar"]`（`absolute inset-0`），rail 入口必须 `position:relative` 叠在它上面，否则点击落到展开侧栏按钮上。
- 账号下拉菜单（点头像弹出的小菜单）第一项 **Bloom++**（`showAccountMenuEntry`，默认假）。打开后插在菜单顶部；关掉则不插入。 `showBloomMenu`（默认真）：指针停在这一项上时，菜单右侧（右边放不下就放左边）弹出 Bloom++ 子菜单：Plugins、Themes、Quick CSS 三项打开面板的对应分区；分隔线下是插件列表，点一项打开该插件的设置小窗。列哪些插件由 `menuPlugins` 组件里的开关决定（存 `menuPicks: {插件名: boolean}`，没设过的插件默认按“有可见设置项”列出，同 Void++ PluginsFlyout）。子菜单挂在 `<body>` 上，菜单项在 `pointerdown` 时执行，因为 Radix 在菜单外按下指针就会关菜单；账号菜单关掉时子菜单一起移除。
- 油猴菜单命令 “Bloom++ settings”，任何时候都能打开面板（侧栏找不到时的保底）。ChatGPT.app 里 ⌘⇧B（Windows / Linux 为 Ctrl+Shift+B）同样打开面板。油猴菜单和快捷键不算“必须留一个可见入口”。

面板（挂在 `document.body`，居中卡片，Void++ 设置的外观）：
- 头部同一行：花形图标 + 标题 **Bloom++** + ⓘ 提示（悬停或键盘聚焦立即显示 “Toggle features. Some need a reload. Click the sliders icon to configure.”）+ 与标题簇之间留出较宽间距的分区胶囊（Void++ 的 Plugins / Themes / Quick CSS，仍在标题同一行，不和版本号、关闭按钮重叠）+ 右侧版本号 + 关闭。ⓘ 和所有图标按钮的提示用 Bloom 自己的提示气泡（`data-bloom-tip`），不用浏览器 `title`（后者约 1 秒才出现）。
- 三个分区：**Plugins** 是下面描述的插件列表；**Themes** 分“Online themes”（输入以 `.css` 结尾的 https 地址，`GM_xmlhttpRequest` 下载，文件头 `/** @name … */` 作为名字，否则用文件名；每次加载页面重新下载已启用的在线主题，内容变了才更新缓存）和“Local themes”（名字 + CSS，只存本机），每个主题一行：名字、地址或 “Local”、复制地址/编辑、删除（再点一次确认）、开关；**Quick CSS** 是一个开关加 CSS 编辑框，边输入边生效。主题和 Quick CSS 由隐藏的必需核心插件 `Themes`（`Init` 阶段）放进一张样式表，缓存的 CSS 在首屏前就生效。app 构建没有 `GM_xmlhttpRequest`，只能用本地主题和 Quick CSS。
- 分类标签（下划线式，只在 Plugins 分区、分区胶囊下面）：Favorites / Recent / All / Chat / UI / Privacy / Other。Recent = 最近 7 天有功能性提交的插件（构建时从 git 记录盖章，跳过 chore/docs/ci/style/test/build/brand），按时间倒序；Other = 没有 chat/ui/privacy 标签的插件，没有就不显示该标签。
- 搜索框（占位 “Search N plugins...”）+ 过滤下拉 All / Enabled / Disabled，右缘与卡片列和滚动条对齐，输入框下不另留空带。Themes / Quick CSS 的工具行同一右缘、同一顶距。
- 插件卡片：三列铺满面板内容宽（滚动条贴在面板右缘，不另留一条空白；底边内边距跟滚动内容走，不在最后一排下面空出一条）。图标块、名称、两行描述、作者页脚；右上角 ☆收藏、📌置顶（置顶的排最前）、⚙设置（有可见设置项才出现）、开关。每个可选插件都有开关，关掉时轨道仍是可见的灰色，圆钮靠左。必须开启的插件（`required`，目前只有 Settings）开关保持打开且不能点，不显示置顶，改放一个提示 “This plugin is required for Bloom++ to work”；卡片整体变淡。All 标签里这些卡片排在一条横线下面，和 Void++ 一样；其它标签里如果出现，样式相同但不单独分段。隐藏类插件的 `display:none` 选择器都带 `:not([data-bloom])`，Bloom 自己的按钮带 `data-bloom="control"`，所以不会把面板里的开关藏掉（NoDictation 的 `[aria-label*="Dictation"]` 曾经藏住 “Enable NoDictation”，因为插件名里含有 Dictation）。
- 点 ⚙ 弹出独立的插件设置小窗（叠在列表上，关掉回到列表）：插件名、描述、作者、各设置项（布尔开关、滑块带数值、下拉、文本/数字输入、自定义组件），底部 Reset（确认后恢复默认）。Esc 关闭。
- 空状态文案：“No plugins match your search.” / “No favorites yet. Star a plugin to see it here.” / “No plugins updated in the last 7 days.”

- 新插件（`knownPlugins` 里首次见到不足 2 天）的名称旁显示 **New** 徽章。
- 锚点自检（2.9）判定缺失的插件，卡片描述下方显示一行警示：“Can't find its place on this page. It may need an update.”（ChatGPT.app 里是 “Paused: can't find its place on this page.”），悬停显示缺的选择器。

存储：`plugins.Settings.pinnedPlugins: string[]`、`plugins.Settings.starredPlugins: string[]`、`plugins.Settings.knownPlugins`、`plugins.Settings.landmarkNotice`。 主题和 Quick CSS 存在 `plugins.Themes.themes: {id, name, url?, css, enabled}[]`、`plugins.Themes.quickCss: string`、`plugins.Themes.quickCssEnabled: boolean`（默认真）。

---

## 4. 插件

表头说明：**默认**＝首次安装是否开启；**时机**＝启动阶段；**标签**＝分类。所有设置键都在 `plugins.<插件名>.<键>`。

### 4.1 ChatStateFavicons — 标签页图标显示对话状态

默认开｜`HostReady`｜chat, ui｜Void++ 同名

用户看到的：
| 状态 | 条件 | 图标 |
| --- | --- | --- |
| wait（空闲） | 没在生成、没有草稿、没有刚完成 | ChatGPT 官方图标 |
| rotate（生成中） | 本页正在生成（即使输入框里还有字） | 叠加样式的蓝色 |
| done（完成） | 本页刚生成完且没被用户中止；保持到用户开始输入或切会话 | 绿色 |
| ready（就绪） | 输入框里有真正的草稿文字（芯片不算），且不是刚生成完那一帧 | 橙色 |
| error（出错） | 生成以错误结束（SSE 错误、错误 toast、重试按钮） | 红色 |

- 用户点 Stop → 回 wait，不画完成。离开生成中的会话 → wait。首条消息迁移 `/`→`/c/{id}` 仍然能画 done。
- 后台标签页也要及时变化（通知响的时候图标必须已经是 done）。

设置：`style` 下拉 —— `original`（Emoji：🔄 ✔️ 👍 🚫）、`badge`（白花 + 右下角带符号的圆徽章）、`dot`（白花 + 右下角圆点）、`hole`（花本身着色）、`bg`（**默认**，圆角色块底 + 白花）。

实现约束：官方 `<link rel=icon>` 永远留在树上，只“停用”（`media="not all"`，`rel` 改名并记住原值）；Bloom 自己的 `#bloom-chat-state-favicon` 永远是最后一个 icon link；wait 时把这条 link 的 href 指向官方图标 URL（不拆 overlay，避免 Chrome 切换延迟）；彩色状态是 32×32 PNG（canvas 绘制）；插件停用时才恢复官方 link。

### 4.2 InputHistory — 输入历史

默认开｜`HostReady`｜chat｜Void++ 同名

- 在输入框里按 ↑ / ↓ 翻看以前发送过的提示词，像 shell。光标不在首行/末行时不拦截（多行编辑照常）；`Alt+↑/↓` 无论光标在哪都翻。
- 翻到历史时输入框上方显示小 HUD “3 / 42”；Esc 放弃翻看并恢复原草稿；翻回最新一条之后恢复原草稿。
- 发送（Enter、点 Send、表单提交）时记录；同一文本 2 秒内去重；重复的旧条目移到最新。
- 输入法组字中（`isComposing`）不处理。

设置：`maxEntries` 滑块 10–500（默认 100）；组件：历史管理（搜索、每页 10 条分页、展开全文、复制、删除单条、Clear all 确认）；隐藏 `entries: string[]`。

### 4.3 NoShareLink — 隐藏分享按钮

默认关｜`Init`｜ui, privacy｜Void++ 同名

CSS 为主。设置：`hideShareChat`（会话头部 Share 和用户消息操作栏的 Share prompt，默认真）、`hideShareProject`（项目页 Share，默认真）。新版项目页（`/g/g-p-…/project`）的 Share 是没有 aria-label、没有 testid 的 `button[aria-haspopup=dialog]`，只能靠文字识别：在项目页（非会话路由）上把文字恰为 Share / 分享 的这种按钮标成 `data-bloom-share="project"`，再由 CSS 隐藏；离开项目页或停用插件时清掉标记。

### 4.4 NoDictation — 隐藏听写按钮

默认关｜`Init`｜chat, ui｜Void++ 同名

纯 CSS。隐藏输入框的 Dictation（语音转文字、中文“听写”）按钮；**绝不隐藏** Voice（语音对话）按钮，也绝不隐藏带 `data-bloom` 的 Bloom 控件。设置：`hideDictationSettings`（默认真）同时隐藏 ChatGPT 设置里整行听写开关（新版是独立页面 `/settings/…`，行容器 class 含 `settings-row`；旧版设置对话框同样适用）。

### 4.5 NoSidebarIdentity — 隐藏侧栏显示名

默认开｜`Init`｜ui, privacy｜Void++ 同名

- 隐藏侧栏账号芯片里的显示名（保留占位，头像和芯片可点）。
- 设置：`hideUsername`（默认真）、`hideEmail`（隐藏 mailto，默认真）、`enlargePlan`（名称隐藏时把 Plus/Pro/Free 字号放大到 14px，默认真）、`alignPlanWithAvatar`（名称隐藏时去掉名称那一行，让套餐文字和头像垂直居中，默认假）。
- 不隐藏头像、不隐藏 Bloom++ 行，不改芯片布局。

### 4.6 CustomSidebarIdentity — 自定义侧栏头像和名字

默认关｜`HostReady`｜ui｜Void++ 同名

- 替换侧栏账号芯片的头像和显示名；字段为空则保留官方值。只影响本地显示。
- 头像来源：https 图片 URL、`data:image…`、粘贴图片、拖入/选择文件。https URL 用 `crossOrigin="anonymous"` 的 `<img>` 直接载入画布（chatgpt.com 的 CSP connect-src 会拦 `fetch`，img-src 不拦），要求图床带 CORS 头；`avatarSource` 存原 URL 或 data URL。圆形裁剪器：拖动平移、滚轮或滑块缩放（1–4×），Reset 复位裁剪，Clear 清除图片。裁剪结果烘焙成 256px PNG data URL 保存。
- 设置：`displayName`（字符串）、`avatarSize`（展开侧栏里的头像直径 24–64，默认 40；收起的 rail 固定 32，官方原生是 24）、`applyToMenu`（同时替换账号下拉菜单顶部的头像和名字，默认真）；隐藏：`avatarUrl`（烘焙结果）、`avatarSource`（原图，用于重新裁剪）、`cropX` `cropY`（0–1，默认 0.5）、`cropZoom`（默认 1）。
- 官方头像可能是 `<img>`，也可能是无图片的首字母圆（如青绿色 “18”）；两种都要盖住。
- 不改邮箱、不改套餐文字；StreamerMode 开着时自定义头像同样被模糊。

### 4.7 RecentTopics — 最近会话切换器

默认开｜`HostReady`｜chat, ui｜Void++ 同名

- 按住 `Ctrl` 再按 `` ` ``（兼容中文输入法下的 `·`、日文 `｀` 等同键位）弹出最近打开过的会话列表（Arc 式）；继续按 `` ` `` 往下选，`Shift` 反向，松开 `Ctrl` 跳转。也可 Enter 确认、Esc 取消、点击某项跳转、点外面关闭。
- 官方 ChatGPT.app（Codex）把与 Bloom 相同的 `Ctrl`+`` ` `` 绑在 `toggleTerminal`（Open Terminal，另有 `CmdOrCtrl+J`）上。侧栏展开时两边都会收到 keydown：Bloom 打开切换器，官方也会把焦点送到终端输入框。侧栏收起后，官方会在 keydown 上 `preventDefault`，Bloom 的 keydown 监听有时根本不会跑到，面板就打不开；同一下按键的 keyup 仍会到达页面（2.1.5）：若当时面板还没打开（或官方界面已把面板节点从文档里拆掉、模块里还留着已脱离的引用），就在 keyup 打开一次，不在 keyup 上循环选项。松开 Ctrl 仍然确认跳转。收起对话侧栏时官方会卸掉会话列表滚动容器；2.1.5 起 RecentTopics 不再因此被 pause（导航栏还在就保持运行），这样收起后的 `Ctrl`+`` ` `` 仍然能打开切换器。
- 面板居中，横向排卡片（Arc 式，同 Void++）：每张卡上方是 16:9 缩略图，画最后一轮的用户气泡（靠右，最多两行）和助手回复（靠左，最多四行）；没有预览时显示 Bloom 花形，New chat 首页显示加号；下方是会话标题和带文件夹图标的项目名（如有）。卡片宽度随窗口变化（8.5–12.75rem），放不下时面板横向滚动。←/→ 和 ↑/↓ 都能切换。
- 列表按“最近访问”排序，当前会话排第一，打开时默认选中第二项。
- 标题来源：已缓存 → 网络采集的标题 → 侧栏链接文字 → 页面标题。离开会话、标签页隐藏时记录该会话的预览。
- 跳转优先点击侧栏里对应行或链接（SPA 内跳转）。`local:{uuid}` 与裸 uuid、`local:client-new-thread:{uuid}` 视为同一会话，避免切到最近记录时因 id 形式不同找不到行。网页版找不到行时才 `location.assign('/c/{id}')` 或 `/`。ChatGPT.app 的地址一直是 `app://-/index.html`，没有 `/c/{id}`，硬跳转会卡在官方加载页，所以只点击官方侧栏行 / New chat / Home 按钮，必要时先点“显示侧栏”等行出现；绝不点击 `a[href="/"]`、`a[href="/index.html"]` 或 `a[href^="/c/"]`，也绝不 `location.assign`（网页版那份 fallback 在 `app:` 协议下也不会执行）。卡在加载页时，再点侧栏会话标题或顶栏标题也会像没反应、要连点好几次，这是同一类问题，不是另有一层挡住点击。官方标题栏（`data-app-shell-titlebar`）本身是 `pointer-events: none` 的拖动手势区，顶栏上的会话标题文本不可点；侧栏行外层也可以是 `pointer-events: none`，点击仍打在标题文字上并冒泡到行的官方 `onClick`。Bloom 的 `openConversation` 也是对行调用 `click()`，即使行是 `pointer-events: none`。
- 设置：`maxRecent`（下拉 3–12，默认 5，存字符串）、`includeHome`（把 New chat 首页也算进列表，默认真）；隐藏：`visits: string[]`（`"home"` 代表首页）、`titles: {id: 标题}`、`previews: {id: {user, assistant}}`、`projects: {id: 项目名}`。
- 面板是设置卡片的外观（Bloom 底色、细边框、长阴影），选中卡片加描边。没有记录时显示 “Open a few chats, then hold Ctrl+` to switch.”，松开 Ctrl 只关闭面板。
- 打开一条已删除或无权访问的会话时，ChatGPT 请求 `GET /backend-api/conversations/{id}` 得到 404，宿主发出 `conversation-missing`，RecentTopics 把它从 `visits`、`titles`、`previews`、`projects` 里删掉。

### 4.8 Cleaner — 清理界面

默认开｜`Init`｜ui｜Void++ 同名

纯 CSS 隐藏，每项一个开关（默认全开）：
- `hideDownloadApps`：Download apps / Get the app 入口。
- `hideDisclaimer`：输入框下方 “ChatGPT can make mistakes…” 提示。普通会话里是 `[data-testid*="disclaimer"]`；GPT 页面（`/g/…`）上没有 testid，是对话区里吸底容器（`.sticky`）中的 `[data-markdown-copy].select-none`（消息正文可选中，不会带 `select-none`）。
- `hideUpgrade`：Upgrade / Get Plus / Get Pro / Try Go 等升级按钮和卡片。
- `hideLockedModels`：模型选择器里锁定、不可用的模型。
- `hideHomePromo`：首页的 GPT/应用/Codex 推广横幅。
- `hideAds`：Free 套餐的广告、赞助位。
- `hideNotices`：隐藏 GPT 页面输入框上方的 “Migrate your GPTs to plugins by December 11” 提示（form 里的 `aside`，关闭按钮是 `button[aria-label="Dismiss migration notice"]`）。只用 CSS 隐藏，不替你点关闭。只隐藏 `aside` 本身，以及只装着它的外层 `div`（`aside` 是唯一子元素，或唯一子元素里唯一的 `aside`），所以隐藏的元素里不会有输入框。2.0.38 及以前还会隐藏 `aside` 的祖父 `div`；ChatGPT 改了这块结构后，祖父就是输入框的容器，输入框跟着被隐藏了（F-23，2.0.39 修）。也隐藏 Team 订阅页顶部的额度横幅：`main` 里 `div.shrink-0` 的唯一子元素是 `aside[role=status][aria-live=polite].select-none`，里面有警告图标 `.text-warning` 和主按钮 `.bg-primary-solid`（英文是 “A workspace member hit a limit” / “Turn on auto-reload to automatically add credits and prevent future interruptions.”）。只隐藏这个 `aside` 和只装着它的那层 `div.shrink-0`，不碰 `main` 里的对话。会话里的 `[role=status][aria-busy=true]` 和 `.text-chatgpt-recovery` 对不上这些类，不会被藏。
- `hideInvite`：隐藏侧栏底部的 “Invite team members”（Team 工作区，2.0.74）。靠文字识别：`main` 和对话框之外（即侧栏、rail 和账号区）文字恰为 Invite team members / Invite members / 邀请团队成员 / 邀请成员 的按钮或链接（会话链接 `a[href^="/c/"]` 不看）标成 `data-bloom-invite`，再由 CSS 隐藏，只装着它的那层 `div`（新壳里是 footer 里带内边距的 `div`）也一起隐藏，否则这条 16 px 的透明条盖在侧栏列表最下面，挡住点击（2.0.76）；停用插件时清掉标记。

不能隐藏整个输入框区域、Voice、Share、头像、Bloom++ 行。

### 4.9 ResponseNotification — 回复完成通知

默认开｜`HostReady`｜chat｜Void++ 同名

- 本页回复正常结束时（不是用户中止、不是出错、不是离开会话）播放提示音 + 浏览器通知 “<会话标题> finished answering.”（标题 “Bloom++”，点击通知聚焦标签页）。
- 离开时还在回答的会话（后台会话）答完时同样提醒。判定看侧栏原生标记：会话行 `[data-sidebar-chatgpt-conversation-key="chatgpt:conversation:{id}"]` 里的 `[data-sidebar-indicator]` 从 `working` 变成 `unread`（2026-10 实机：回答中是 `working` 加 `[role=status][aria-label=Working]` 转圈，后台答完是 `unread` 加蓝点和 sr-only “Unread”，打开后清空），且该会话不是当前打开的会话。宿主 `generation` 发出 `background` 事件；属性变化用单独的 MutationObserver 同步判定，后台标签页不受计时器节流。多个标签页各自都会看到：通知和提示音经 `localStorage` 键 `BloomNoticeClaim`（同一会话 30 秒内只认第一个）只响一次。
- 设置：`sound`（默认真）、`soundUrl`（自定义音频 URL，空则用与 Void++ 相同的默认完成音 `done1`（内嵌 MP3 data URI，Web Audio 解码，音量 0.5；1.4.117 的两音符振荡器提示音已弃用）；chatgpt.com 的 CSP media-src 会拦 `<audio>`，所以用 `GM_xmlhttpRequest`（`@connect *`）下载，再用 Web Audio 解码播放，按 URL 缓存；下载或解码失败时退回默认完成音）、组件 “Preview” 试听按钮（单独一个按钮，无说明行）、`browserNotification`（默认真；优先 `GM_notification`，否则 Web Notification，首次点击页面时请求权限）、`onlyWhenHidden`（仅在标签页隐藏时通知，默认真）。

### 4.10 PromptQueue — 生成中排队追问

默认关｜`HostReady`｜chat｜Void++ BetterQueue 对应

- 回复生成中在输入框按 Enter（或点 Send）时，不打断当前回复，而是把草稿放进队列并清空输入框；当前回复结束后自动发送队首，再等那条回复结束发下一条（每条单独发送，绝不合并）。
- 队列按会话分开，每个会话最多 8 条（满了不再清空输入框）；首条消息迁移 `/`→`/c/{id}` 时整队跟过去；真切会话时不把队列发进离开的会话。
- 刷新后队列还在：每次改动都把已有会话 id 的队列写进本标签页的 `sessionStorage`，同时写进 `localStorage`（键 `BloomPromptQueue`）。启动时先读本标签页，没有再读本浏览器的副本，按原顺序放回托盘。其它标签页通过 `storage` 事件看到同一份队列。谁改了队列谁拿到发送权（`BloomPromptQueueClaim`，约 4 秒不续就过期）；生成结束时只有持有发送权的标签页会自动发出队首，所以两个标签页不会各发一次。关掉插件的 `persistAcrossRefresh` 后两处都清掉。刷新后如果 ChatGPT 接着生成被打断的回复，这条结束后照常发队首；如果回复已经结束，队列留在托盘里等用户点 Send now，不在页面刚加载时自己发出去。还没有会话 id 的新对话队列不存。1.4.117 和 2.0.40 及以前都只放在内存里，刷新即丢（F-25，2.0.41 修，当时只写本标签页）。`persistAcrossRefresh`（默认真）关掉后不再写入、也不再读回。
- 入队时记下当时模型选择器上的模型（`data-testid="model-switcher-dropdown-button"` 的文字，菜单项 `data-testid` 以 `model-switcher-` 开头）。发出这一条之前先点对应菜单项，点不中就在约 3 秒内重试，仍然点不中也照常发送，不把消息吞掉。发出后如果开着 `stickyOnNavigate`，选择器回到切会话前记住的模型，而不是停在这一条的模型上。托盘在文字和按钮之间显示模型芯片（`showQueueMode`，默认真）；没有读到模型就不画芯片。旧的纯字符串队列仍能读回来。
- `stickyOnNavigate`（默认真）：用户在模型菜单里点过之后记住这个模型；切到别的会话时重新点开菜单并选中它。ChatGPT 把选择器拨回去时，不把那个新值当成用户的选择。
- 2026-10 新版模型选择器是 `button[aria-label="Select ChatGPT model"]`，没有 testid，按钮上只显示思考强度（如 “Extra High”），用 `data-selected-reasoning-effort`（`none` / `medium` / `high` / `max`）识别；菜单里强度是一个 Power 滑块（`[data-reasoning-slider]`，只认 ←/→），模型是 `menuitemradio`。队列和 `stickyOnNavigate` 记的是强度：要换时打开菜单，每次按一下方向键（到头换方向），直到 `data-selected-reasoning-effort` 对上，再按 Esc 关菜单。菜单开着时按钮文字是 “Thinking effort”，这时不取文字。2.0.71 及以前匹配不到这个按钮，队列项没有模型标签，锁定也不起作用（2.0.72 修）。发出后拨回的是开始发送这一条之前选择器上的强度（用户生成中改过的也算），没有才用 `stickyOnNavigate` 记住的那个；拨回同样逐步重试到对上为止。用键盘改强度（菜单里 ←/→、Esc 关菜单）也会更新记住的模型。2.0.72 发送后读的是已经拨成队列项的强度，又只试一次，选择器停在队列项的强度上（2.0.73 修）。
- 用户点 Stop 不触发发送；出错不发送；输入框里有别的草稿时不覆盖。
- `Alt+Enter` 放行一次原生行为（直接打断并发送）。
- 输入框上方的队列托盘（Grok “queued-messages-tray” 骨架、ChatGPT 配色）：
  - 标题按钮 “N Queued messages”（点击折叠/展开列表）。
  - 每行显示全文（最多两行截断），右侧：Remove from queue、Edit（原地变成 textarea，Enter 保存、空内容即删除、Esc 取消）、Send now（立刻打断并发送这一条，也可在空输入框按 Enter；打断后 ChatGPT 要过一会儿才重新启用 Send，所以写入草稿后每 150ms 重试点 Send，直到草稿被发出、开始生成或约 3 秒超时）。Edit 的 Enter/Esc 在 window 捕获阶段处理，因为 ChatGPT 的 React 根会在 document 捕获阶段截停 Esc。标题按钮带 `aria-expanded`。
  - 按住行拖动（超过 6px）重新排序。
  - 按钮悬停提示显示在托盘标题行右侧。
- 设置：`replacePending`（默认假：Enter 追加；真：只替换最后一条，不丢前面的）、`showQueueMode`（默认真）、`stickyOnNavigate`（默认真）、`persistAcrossRefresh`（默认真）。

### 4.11 WiderChat — 加宽对话

默认开｜`Init`｜ui｜Void++ 同名

纯 CSS：把对话内容列和输入框的最大宽度改成设置值。设置：`width` 滑块 40–96 rem（默认 64；ChatGPT 原生约 40–48 rem）。

### 4.12 ComposerOpacity — 输入框透明度

默认开｜`Init`｜ui, chat｜Void++ 同名

纯 CSS：输入框背景半透明 + 背景模糊，让对话内容透出来；同时去掉输入框区域底部的实色底板和渐变遮罩。新壳的输入框是 `form[data-chatgpt-composer]`。胶囊圆角是 ChatGPT 的内联 `border-radius`，有时在 `[class*="ComposerLayoutRoot"]` 上，有时在 `[class*="ComposerLayoutBody"]` 上，另一层则是同尺寸、圆角为 0 的盒子。半透明和 `backdrop-filter` 打在 Body 上。当前页圆角在 Root（26px），Body 是直角；Root 默认 `overflow: visible`，不裁子元素，所以 Body 的方形填充从胶囊四角漏出，输入框四周变成一块矩形底板。只要有 Body，就清掉 Root 的背景和模糊，并给 Root 加 `overflow: clip`，让方形填充被 Root 自己的圆角裁掉。圆角写在 Body 上时，Root 圆角为 0，这次裁剪不会改变 Body 自己的胶囊。没有 Body 但有 Root 时（更早的新壳）才把半透明打在 Root 上；两者都没有时才退回旧的 Tailwind 类名（`corner-superellipse`、`bg-token-*`、`shadow-short`），免得误伤输入框里带这些类的按钮。半透明底色取底板自己的 `--composer-layout-surface-background`（ChatGPT 按 `data-composer-surface-variant` 设置，深色下是 #1b1b1b），按 `opacity` 用 `color-mix` 调成半透明，跟随页面主题；旧壳没有这个变量时依次退回 `--color-bg-primary`、`--bg-primary`、`--main-surface-primary`，最后是系统色 `Canvas`（跟随 `color-scheme`），不写死白色。识别输入框用 `form:has(:is(输入框选择器))`：输入框选择器里的 `form [contenteditable].ProseMirror` 直接放进 `form:has()` 会要求表单里再套一个表单，永远匹配不到。设置：`opacity` 0–100（默认 100 = 原生，不注入任何样式）、`blur` 0–40 px（默认 16，仅在不透明度 < 100 时生效）。不影响点击。

### 4.13 BetterNavigator — 对话目录

默认开｜`HostReady`｜chat, ui｜Void++ 同名（Void++ 用 Grok 原生刻度条，Bloom 自绘）

- 当前刻度的判定与 Void++ 相同。视口是滚动容器顶到输入框顶，阅读线在这段高度的 28%。一条消息算越过阅读线，看的是正文开头（用户消息的 `.whitespace-pre-wrap`，助手消息的 `.markdown` / `.prose`），不是套着 “You said” 和时间戳的外层盒子；外层上沿比正文早大约一百像素，会把高亮提前一条。从新往旧回看时，当前条的正文上沿还在阅读线下方 24px 以内就保持不变。滚到最顶高亮第一条。滚到最底高亮最后一条：新壳的滚动容器是反向的，`scrollTop` 接近 0 才是最底，不能把 0 当成最顶；最后一条的底部落在输入框上方 80px 内时也算最底。
- 对话区右边缘一列短横线刻度（与 Void++ 相同：贴滚动容器内容区右缘、内缩 0.75rem），每个回合一条（用户 ❓ / 助手 🤖）；当前阅读位置的刻度更长更亮。刻度列的盒子盖住滚动容器顶部到输入框顶部这一段，刻度在这段里垂直居中；装不下时在这段里滚动，不画出输入框。悬停展开的目录卡片也在这段里垂直居中，超出则在卡片内滚动。不跟随内容列宽度，WiderChat 调宽也不会压到正文。与 Void++ 一样只在消息结构（角色、消息 id）变化时重建刻度，流式输出时只原地更新摘要和 streaming 样式。右侧栏或输入框托盘把这段挤窄时，`ResizeObserver` 跟着滚动容器、输入框和右侧栏重定位，刻度仍钉在聊天列上。贴边用滚动容器的视口盒换算内容区右缘，并让开钉在对话上的摘要栏（`data-summary-panel-variant`）和桌面 app 右侧栏：祖先若设了 `zoom: 1.1`，不能把未缩放的 `clientWidth` 和已缩放的 `left` 加在一起，否则刻度会压进正文或压到右侧栏上（2.0.87）。页面上只保留一根刻度列：`start` 会收掉多余的 `[data-bloom=navigator]`，`stop` 卸掉根节点，热替换 / 二次注入会先停掉 `window.Bloom` 上的旧实例再画新的（2.0.88）。
- 鼠标悬停刻度列展开目录卡片：每行 emoji + 回合摘要（最多 80 字）；顶部显示 “N / M”。目录在刻度列左侧，中间有 0.25rem 空隙，斜向移动时指针会离开两者：刻度列到目录之间有一条全高隐形桥，指针朝目录移动时目录保持打开（安全三角），离开两者或不再朝目录移动后关闭（2.0.85）。
- 点击刻度或目录行跳转到该回合（近的平滑滚动，远的瞬间），跳转后给目标加一个短暂边框高亮（`jumpEffect` = border / none）。
- 焦点不在输入框时 `↑` / `↓` / `Home` / `End` 在回合间跳。跳转（键盘、点刻度或目录行）后当前标记直接落在目标上，`↑` / `↓` 从这个目标往前后走，而不是从阅读线位置算，否则短消息会被跳过（Home 后按 ↓ 曾直接到第 4 条）；用户自己滚动（滚轮、触摸、按住滚动条、翻页键）后标记重新跟随阅读位置。
- 只有看得见的弹窗（`[role=dialog]` 有布局盒、且不在 `[inert]` 里）才让这几个键交给页面。会话页常驻一个 quick-chat 的 `section[role=dialog]`（带 `data-state="open"`、`aria-modal="false"`，父元素 `hidden inert`，0×0），2.0.71 把它也当成打开的弹窗，键盘跳转在会话页完全失效（2.0.72 修）。
- 同一回合里连续的多条助手消息（GPT 调用工具时的中间消息，ChatGPT 只显示成折叠的 “Analyzed” 步骤）合成一条，摘要和跳转目标取最后一条（真正显示的回复），与会话主链“连续助手消息只留最后一条”的规则一致。这些步骤有时只画在用户回合内部、没有单独的助手 search unit：这时仍在该用户回合后补一条助手刻度。摘要优先取该回合里、不在 search unit 中的助手说明（`data-markdown-text-style="assistant-message"`，例如 “Continued translating the screenplay”），多条用 “ · ” 连接，跳转落到第一条说明；没有说明时才退回最后一个 activity header（Analyzing、Analyzed、Analysis paused、Analysis errored）。目录里不再把每条都显示成一样的 “Analyzed” / “Analysis paused”。
- 长对话里 ChatGPT 只挂载视口附近的回合（虚拟列表）：目录按见过的顺序记住回合，滚出视口也不删，不会改写成当前这一屏。点未挂载的回合时逐步滚动直到它挂载再定位。新壳的滚动容器是反向的（`flex-direction: column-reverse`，`scrollTop` ≤ 0），ChatGPT 只在滚到顶时才挂载更早的回合（先显示 `[role=status]` 转圈，实机上可能要近 10 秒）；所以按时间（最多 30 秒）而不是按步数等待：还能滚时每帧以 `behavior: "instant"` 往目标方向翻 0.9 屏，滚不动（到顶）时每 200 ms 查一次，不逐帧空转；每步重新取滚动容器。用户自己滚动（滚轮、触摸、按住滚动条、其他按键）会取消寻找。
- 编辑用户消息（或重新生成某条回复）会切到新分支：ChatGPT 删掉旧回合和它后面的整段回合，新回合的 turn key 是新用户消息 id，不会再拉一次会话。所以看 `POST /backend-api/f/conversation` 的 `parent_message_id`：目录里该消息所在回合之后、已不在页面上的回合都是旧分支，连同它们的消息 id 一起丢掉，主链里同 id 的回合也不再补回。父消息不在目录里（编辑第一条消息）时，等新用户回合成为页面上第一个回合，再丢掉其余未挂载的回合。2.0.71 及以前旧回合会留在目录里，编辑后新旧两条并列（2.0.72 修）。
- 会话主链只补目录里还没有、且正文对得上的回合（例如还没滚到的第一条 “zh-cn” 会按主链顺序补到前面）。DOM 的 turn key 和窗口接口的 message id 经常不是同一个：同一句 “continue where you left” 不会因为对不上 id 就再列一排在最前面，也不会把整段主链按时间重排到已见回合之前。新窗口的合并规则不变：已知 `create_time` 的消息按时间排序，只有整段都更早才放到前面，缺时间的窗口不当成最旧。
- 正在生成的助手回合刻度画成虚线，结束（出现复制/点赞按钮或生成图片）后恢复实线。虚线只跟真正还在输出的那一条：它滚出虚拟列表后，虚线留在目录末尾，不会改标到当前视口里最后一条。助手气泡还没挂上、目录里只有刚发出的用户回合时，末尾仍补一条虚线助手刻度；生成结束就去掉。关掉助手回合后，虚线落在最后一条用户刻度上。
- `Home`（或点第一行）跳到第一条后 30 秒内，如果 ChatGPT 又在前面加载了更早的回合（目录第一条变了），且用户没有自己滚动，就重新跳到新的第一条：ChatGPT 加载完会把视图甩回底部，这样最终仍落在整个会话的第一条上，并带跳转高亮。
- 摘要规则：用户回合取正文；带文件的用户回合取文件下面的正文，没有正文则 “File”；图片生成回合 “Image” 或 “Image ×N”；助手回合取正文，跳过 “N sources” / “Web search” / 工具行。
- 刻度样式：空闲 1.25rem × 2px，当前 1.75rem × 2px + 微光；颜色是 `--text-primary` 的 40% / 83%。目录卡片宽 `min(18rem, 70vw)`。
- 只有一轮对话也显示。
- 设置：`showAssistant`（刻度和目录里也列出助手回合，默认真；关掉后刻度、目录和 “N / M” 都只算用户消息，与 Void++ 一致）、`jumpEffect`（border 默认 / none）。

### 4.14 MessageTimestamps — 消息时间

默认开｜`HostReady`｜chat｜Void++ 同名

- 在每条消息上方显示发送时间（今天只显示时间，其余显示 “9月27日, 14:05” 这类本地化日期 + 时间，跨年带年份）。
- 时间来自 ChatGPT 自己加载的会话 JSON 里的 `create_time`；刚发出的消息先用本地当前时间。已知时间缓存在设置里（最多 1500 条），刷新后不闪。
- 已有原生 `<time>` 的消息不重复画。
- 设置：`sourceTimeZone`（原时区，默认 UTC。ChatGPT 的 `create_time` 是绝对时刻，保持 UTC。只有该数字其实是 Shit GPT 插件所选时区的墙钟时，才改成同一项：美国东部、美国中部、美国山地、美国西部、日本、台湾；显示始终换算到系统时区）、`hideOwnMessages`（不给自己的消息打时间，默认假）；隐藏 `stamps: {messageId: ms}`。当天只显示钟点，不是当天的一定带日期，不能关掉。按系统时区的日历日判断。

### 4.15 StreamerMode — 直播模式

默认关｜`Init`｜privacy, ui｜Void++ 同名

纯 CSS 模糊（`blur(6px)`），每项一个开关（默认全开）：
- `conversations`：侧栏 Recents 会话标题，以及 RecentTopics 切换器里的标题和预览（悬停该项时取消模糊）。
- `projects`：侧栏项目名、切换器里的项目名（悬停取消）。旧壳的项目是 `a[href*="/g/g-p-"]` 链接；新壳侧栏没有项目链接，项目行是 `div[role=button][data-app-action-sidebar-project-row]`（带 `data-app-action-sidebar-project-label`），整行模糊，悬停该行取消。项目下的会话是 `/g/g-p-…/c/…` 链接，归 `conversations` 管。
- `accountAvatar`：账号头像（含自定义头像），以及官方 Settings 的 Account / Profile 页上的头像。
- `accountName`：账号显示名，以及官方 Settings 的 Account / Profile 页上的姓名和用户名。
- `accountEmail`：账号芯片和下拉菜单里的邮箱，以及官方 Settings 的 Account 页上的邮箱。新壳（2026-09 实机）的账号芯片和菜单里都不显示邮箱，芯片/菜单这一项只对旧壳生效；Settings 页上的邮箱始终适用。
- `accountAge`：官方 Settings 的 Account 页上的年龄、年龄验证或出生年份。
- `accountPlan`：官方 Settings 的 Account 页上的套餐。
- `headerTitle`：页面顶部当前会话标题。新壳顶栏没有会话标题，这一项只对旧壳生效。两项都保留，因为 ChatGPT 仍在 A/B，旧壳用户还会看到这两处。

不模糊 Bloom++ 行、Bloom++ 面板、输入框、模型选择器、Voice、Share，以及 Settings 里与身份无关的控件（例如删除账号按钮、API 密钥、其它设置项）。

### 4.16 GreetingCustomizer — 自定义首页问候语

默认关｜`HostReady`｜ui｜Void++ CustomGreeting

- 只在新对话首页（`/`）把大标题（“What can I help with?” / “有什么可以帮忙的？”等）换成自己的文案；会话页不动；临时聊天（`/?temporary-chat=true`，包括在页面里切换进出临时模式）也不动，保留原生的 “Temporary chat” 标题，此时也不计为一次到访、不跑定时轮换。不修改 React 节点的文字，用 CSS 覆盖显示。
- 项目首页（`/g/g-p-…` 或 `/g/g-p-…/project`，不是项目里的会话）不改项目标题，只把空输入框的占位换成问候语列表的**第一句**（折成一行）。项目里的会话不换。
- `heroOnlyOutsideProject`（默认真）：项目外只换首页大标题，输入框保留 ChatGPT 的占位。关掉后，项目外的空输入框也显示当前这一句（同样折成一行）。输入框里已有草稿时不覆盖。
- 新壳的原生占位画在输入框里 `p.placeholder[data-placeholder]::before`。显示问候语时把它隐藏（`content: none`），否则问候语和 “Ask ChatGPT” 叠在一起（2.0.71，2.0.72 修）。
- 轮换：`mode` = `refresh`（每次回到首页换一条，默认）/ `interval`（停留首页时每 `intervalSec` 秒换一条）/ `manual`（点标题换一条，有选中文字时不换）。`order` = `sequential`（默认）/ `random`（不连续重复同一条）。项目首页不参加轮换。
- 文案管理组件：新增、编辑、删除，最多 30 条，每条最多 100 字，支持换行；列表为空时提示 “No greetings. The official heading stays.”。
- 设置：`mode`、`order`、`intervalSec`（1–3600，默认 10）、`heroOnlyOutsideProject`（默认真）；隐藏 `greetings: string[]`（默认 3 条名言）、`index`、`lastRandom`。
- 列表为空、离开首页、停用时恢复原标题。

### 4.17 SidebarIdentityOpacity — 左下角账号区透明度

默认开｜`Init`｜ui｜Bloom++ 独有（Void++ 没有同类插件）

纯 CSS：降低侧栏左下角账号区的不透明度，指针移上去时立即恢复 100%（无过渡）。账号区指：展开侧栏里的整个账号区（footer：滚动区或其父元素的下一个兄弟、里面有 `button[aria-haspopup="menu"]`，入口 Bloom++ 行也在里面）；rail 里带 `button[aria-haspopup="menu"]` 的那一行（若官方在同一账号槽里还叠了「Update available」/「有可用更新」，只淡化头像那一支，不把更新按钮一并淡化）；旧壳的 `[data-testid="accounts-profile-button"]`。**头像默认不淡化**（原生头像和 CustomSidebarIdentity 的自定义头像都一样）：元素 `opacity` 在子元素上撤不回来，所以不给账号区整体设 `opacity`，而是沿“账号区 → 头像”这条祖先链，给链上每个元素的其他子元素设 `opacity`（选择器 `:is(账号区, 账号区 :has(头像)) > :not(头像, :has(头像))`）。头像靠身份标记 `[data-bloom-profile-avatar]` 识别（插件自己启用 `useIdentityMarks`）。这条链上元素自己的背景不淡化。不改背景色，不影响点击；下拉菜单挂在别处，不受影响。设置：`opacity` 0–100 %（默认 50；100 = 原生，不注入任何样式）、`fadeAvatar`（头像也淡化，此时整个账号区统一设 `opacity`，默认假）。

### 4.18 Continue — 回复中断后自动续写

默认开｜`HostReady`｜chat｜Bloom++ 独有

- 回复停在投递错误（`.text-chatgpt-recovery` 里出现 “Message delivery timed out” / “Please try again”，且生成已经结束、输入框是空的）并稳定约 1.2 秒后，自动把 `prompt` 写入输入框并发送。默认文案是 “continue where you left”。
- “Connection interrupted. Waiting for the complete answer” 且 Stop 还在、正文仍在变长时不发送。若这条提示还在，并且最后一条回复的长度连续约 8 秒不变，视为卡住：点 Stop 结束这次挂起（这次不算用户取消），再发送。横幅先消失后才会重新计时，避免续写刚发出、旧横幅还在时把新回复停掉。用户自己点了 Stop，或切走会话，这次也不发送。
- 同一次错误只发一条。发出去之后如果又停在新的投递错误上，再发，直到这次成功结束，或同一会话里已经连着发了 6 条。正常结束（`done` 且错误条已消失）后计数清零。输入框里已有草稿时不覆盖。
- 设置：`prompt`（默认 “continue where you left”）。

### 4.19 StarChats — 给消息加星

默认开｜`HostReady`｜chat, ui｜对齐 Void++ 的 MessageStars。不往左侧栏加分组。

- 星在每条消息底部的操作条（`.turn-action-controls`）里，和复制按钮同一行。点它收藏或取消**这一条消息**，不收藏整个会话，也不滚动。空心；点亮后实心橙色。临时聊天（`?temporary-chat=true`）和还没拿到真实 id 的页面没有这颗星。
- `replaceReadAloud`（默认真）：回复操作条里有朗读按钮时，星占它的位置并藏起朗读。关掉则星回到操作条末尾，朗读照常显示。用户消息没有朗读时，星仍在末尾。
- 新壳里用户消息的操作条在用户 search unit 里面，助手回复的操作条在回合里、助手 search unit 外面。操作条不在任何一条消息里时，归给回合里排在它前面的最后一条消息。2.0.71 只认包在消息里的操作条，助手回复没有星（2.0.72 修）。
- 右上角三个点（旧壳 `More`，新壳按钮的 `aria-label` 是 `Chat actions`，悬停提示仍是 More）的左边另有一颗星，嵌在那颗按钮所在的工具条里，不浮动盖住正文。它**不是**收藏按钮：点一下，或指针停在上面，打开当前会话已加星消息的列表。列表挂在按钮下方，不进左侧栏。按钮和列表之间有 6px 空隙：列表朝按钮伸出一条隐形桥，指针朝列表移动时列表保持打开，离开两者后关闭（2.0.85）。点一行跳到那条消息；行尾的星取消收藏。Esc 或点到别处关闭。没有加星消息时列表写 “No starred messages in this chat”。ChatGPT.app 收起侧栏后，右上角这颗星和消息操作条上的星都还在（2.0.129）。同一官方 turn 包装里的多条用户消息各有自己的星，不会共用一个 `data-id`（2.0.130）。
- 大纲上对应的刻度和目录行标成橙色。
- 最多 80 条，新加的排最前。只显示当前会话的星。关掉插件就去掉星星和列表。隐藏数据：`messages: { conversationId, messageId, role, snippet, starredAt }[]`。旧的 `chats` 不再使用，也不会再画进侧栏。
- 设置：`replaceReadAloud`（默认真）。

### 4.20 BetterQuotes — 引用跳转，切会话保留引用卡

默认开｜`HostReady`｜chat, ui

- 点自己消息里的 `blockquote`，或输入框里宿主的引用卡（带 Remove / 关闭 一类按钮、且不在编辑器里的那一行），跳到更早一条包含这段文字的消息。引用至少 8 个字。跳到的那一段高亮约 1.8 秒，并在它旁边放一个 **Back**。再点 Back 回到刚才点的引用。找不到原文就不拦截这次点击。
- 新壳的引用卡在 `[data-composer-attachments]` 里：选中的原文和标签是兄弟 span，标签是图标加 “Selection”，旁边还有 `button[data-slot="popover-anchor"][aria-label="Selection"]`，关闭按钮是 `aria-label="Remove selected text N"`。取原文时去掉按钮，也去掉文字等于某个按钮 `aria-label` 的叶子节点。2.0.71 只去掉按钮，存下的引用末尾多了 “Selection”（2.0.72 修）。
- `persistAcrossChats`（默认开）：宿主引用卡还在时，按当前会话记下原文（还没有 id 的新对话记在 `draft`，变成真实 id 时带走）。切走再回来，宿主卡不在了，就在输入框上方放 Bloom 自己的引用卡。点卡上的 ×，或点宿主的移除按钮，这条记录删掉。发送时如果宿主卡已经没了，把 `> 原文` 写进草稿再发，避免切会话之后引用只剩一张空卡片。临时聊天单独记在 `temporary`。
- 记录在 `sessionStorage` 键 `BloomBetterQuotes`，最多 40 条，不进 `BloomSettings`。关掉 `persistAcrossChats` 会清掉。
- 设置：`jumpToPassage`（默认开）、`persistAcrossChats`（默认开）。

### 4.21 UserQuotes — 自己消息里的引用左边线

默认开｜`Init`｜chat, ui｜纯 CSS

- 只画在用户消息里的 `blockquote` 上（新壳 `[data-chatgpt-search-unit-key$=":user"]`，旧壳 `[data-message-author-role="user"]`）。助手消息里的引用不动。左边线 0.25rem，颜色用 `--bloom-fg-2`。
- 设置：`italic`（默认开，关则不再强制斜体）、`quotes`（默认关，关则去掉装饰引号）。

### 4.22 TemporaryChat — 可选把 New chat 开成临时聊天

默认开｜`HostReady`｜privacy, ui

- 不在侧栏 New chat 下面放 Temporary 按钮。ChatGPT 自己已有临时聊天入口。
- 设置：`openNewAsTemporary`（默认关）。打开后，在侧栏点 New chat 进入 `/?temporary-chat=true`。
- 新壳的 New chat 是 `<button>`，不是链接：侧栏顶部一个（文字 “New chat”），Recents 标题旁一个（`aria-label="New chat"`）。两者都认（文字或 `aria-label` 为 “New chat” / “新聊天”，不在项目行里）。2.0.71 只认 `a[href="/"]`，打开选项后点 New chat 仍进普通对话（2.0.72 修）。

---

### 4.23 CompleteToast — 后台会话答完的页内提示

默认开｜`HostReady`｜chat｜Void++ 同名

- 离开时还在回答的会话答完时（判定同 ResponseNotification 的后台会话），用页内提示条 API（`@api/Notices`，右下角）弹一条 success 提示：会话标题、“Response ready”、×。点提示条打开那条会话（优先点侧栏链接），点 × 关闭；打开那条会话时自动关闭。固定 key `complete-toast`，新的替换旧的。指针停在上面时暂停计时。
- 不显示回复预览：后台会话的回复走 WebSocket，Bloom 读不到正文（Void++ 的 `showPreview` 没有移植）。app 构建里侧栏没有这个标记，不会弹出。
- 设置：`keepUntilDismissed`（默认假）、`duration`（0–20 秒，默认 6；0 等于不自动关闭）。

### 4.24 NoSidebarNewChat — 隐藏侧栏顶部的 New chat 胶囊

默认开｜`Init`｜ui

- 隐藏侧栏标题栏（Codex / 空间 / 项目头下面）那条占满宽度的 New chat / 新聊天 胶囊按钮，连带着只装着它的那一两层 `div`（新壳里是带 `mb-2` 的 `group/nav-list`），避免留下空白。
- 不隐藏 Recents 标题旁那个只有 `aria-label="New chat"` 的加号、收起 rail 上的入口、项目行里的 “Start new chat in …”，也不隐藏会话标题恰好叫 New chat 的链接。
- 设置：`hideSidebarNewChat`（默认真）。关掉或停用插件后按钮重新出现。网页构建和 ChatGPT.app 构建都包含此插件。
- 新壳的胶囊在滚动区 `[data-app-action-sidebar-scroll]` 上面的 header 里，是带可见文字 “New chat” / “新聊天” 的 `<button>`，通常没有 aria-label。靠可见文字识别后标成 `data-bloom-new-chat`，再由 CSS 隐藏；旧壳侧栏里指向首页的 `a[href="/"]` 且文字同样是 New chat / 新聊天 的链接一并隐藏。

## 5. 设置键总表（兼容性清单）

| 插件 | 可见设置 | 隐藏数据 |
| --- | --- | --- |
| Settings | `showSidebarEntry`（默认真）`showSidebarEntryOnHover`（默认假）`showAccountMenuEntry`（默认假；与前两项至少留一真）`resetEntryPosition`（组件）`showBloomMenu`（默认真）`menuPlugins`（组件） | `pinnedPlugins` `menuPicks` `starredPlugins` `entryPosition` `knownPlugins` `landmarkNotice` |
| Themes（隐藏、必需） | — | `themes` `quickCss` `quickCssEnabled` |
| ChatStateFavicons | `style` | — |
| InputHistory | `maxEntries` | `entries` |
| NoShareLink | `hideShareChat` `hideShareProject` | — |
| NoDictation | `hideDictationSettings` | — |
| NoSidebarIdentity | `hideUsername` `hideEmail` `enlargePlan` `alignPlanWithAvatar` | — |
| CustomSidebarIdentity | `displayName` `avatarSize` `applyToMenu` | `avatarUrl` `avatarSource` `cropX` `cropY` `cropZoom` |
| RecentTopics | `maxRecent` `includeHome` | `visits` `titles` `previews` `projects` |
| Cleaner | `hideDownloadApps` `hideDisclaimer` `hideUpgrade` `hideLockedModels` `hideHomePromo` `hideAds` `hideNotices` `hideInvite` | — |
| ResponseNotification | `sound` `soundUrl` `browserNotification` `onlyWhenHidden` | — |
| PromptQueue | `replacePending` `showQueueMode` `stickyOnNavigate` `persistAcrossRefresh` | — |
| WiderChat | `width` | — |
| ComposerOpacity | `opacity` `blur` | — |
| Continue | `prompt` | — |
| StarChats | `replaceReadAloud`（默认真） | `messages` |
| BetterQuotes | `jumpToPassage` `persistAcrossChats` | — |
| UserQuotes | `italic` `quotes` | — |
| TemporaryChat | `openNewAsTemporary` | — |
| NoSidebarNewChat | `hideSidebarNewChat` | — |
| CompleteToast | `keepUntilDismissed` `duration` | — |
| BetterNavigator | `showAssistant` `jumpEffect` | — |
| MessageTimestamps | `sourceTimeZone` `hideOwnMessages` | `stamps` |
| StreamerMode | `conversations` `projects` `accountAvatar` `accountName` `accountEmail` `accountAge` `accountPlan` `headerTitle` | — |
| SidebarIdentityOpacity | `opacity` `fadeAvatar` | — |
| GreetingCustomizer | `mode` `order` `intervalSec` `heroOnlyOutsideProject` | `greetings` `index` `lastRandom` |

---

## 6. 2026-09 ChatGPT 改版后的页面结构（已知事实）

来源：chatgpt-exporter 2026-09-20 至 09-27 的提交（在真实 chatgpt.com 上验证过），以及 Bloom 1.4.110–1.4.117 的记录。ChatGPT 在做 A/B，新旧两套壳会同时存在于不同用户，所以两套都要支持。

### 6.1 新壳（2026-09-20 起）

| 区域 | 结构 |
| --- | --- |
| 主题 | `html[data-theme="dark"|"light"]`；设计 token 改为 `--color-text-primary`、`--color-text-secondary`、`--color-token-border-default` 等 `--color-*`；侧栏行内边距 `--padding-row-x`，侧栏次级底色 `--sidebar-surface-secondary` |
| 侧栏（展开） | 滚动区 `[data-app-action-sidebar-scroll]`；账号/帮助区（footer）是滚动区或其父 `nav` 的**下一个兄弟**，里面有 `button[aria-haspopup="menu"]`（帮助菜单、账号菜单） |
| 侧栏（收起 rail） | `[data-app-navigation-rail]`，本身 `pointer-events:none`，每一行自己开 `auto`；rail 的 footer 也有 `button[aria-haspopup="menu"]` |
| 两种侧栏共存 | 展开侧栏和 rail **同时挂载**，用 `inert` 隐藏其中一个；入口要在两处各放一个 |
| 侧栏目的地 | `[data-sidebar-destination="builtin:automations"]` 等 |
| 会话链接 | `a[href*="/c/{id}"]`，GPT 内会话 `/g/{gizmo}/c/{id}` |
| 对话区 | 滚动容器 `[data-app-action-timeline-scroll]`，**反向滚动**（`scrollTop` 底部为 0，越往上越负）；对话目标 `[data-chatgpt-conversation-selection-target]`。切换会话（侧栏、浏览器前进后退）后 ChatGPT 会把上一个会话留在 DOM 里，放在 `display: none` 的 `div[class*="Workspace"]` 下（没有 `inert` / `aria-hidden`），所以页面上会同时有两个滚动容器。读回合的地方（目录、时间戳、切换器预览、生成状态里的忙碌回合）都只在**可见的**那个滚动容器里找；旧壳没有这个容器，仍在整个文档里找 |
| 回合 | 虚拟列表，只挂载视口附近；每个回合 `[data-turn-key]`；内容 `[data-virtualized-turn-content]`（`content-visibility`） |
| 消息块 | `[data-chatgpt-search-message-ids="id1 id2 …"]`（一个块可含多条消息，最后一个 id 是用户看到的那条；块可嵌套，取最外层） |
| 历史分页 | 列表顶部有 `[role="status"]` 转圈，滚到顶才加载更早的回合 |
| 日期分隔 | `[role="separator"]`（如 “Yesterday 10:08 AM”） |
| 回合操作条 | `.turn-action-controls`；代码块复制 `[data-markdown-copy="code-block"]`；复制按钮 `[data-testid="copy-turn-action-button"]` |
| 生成图片 | `[class~="group/generated-image-preview"]`、`img[alt="Generated image"]` |
| 输入框 | `textarea[name="prompt"]` 或 `#mobile-composer-prompt`；旧版是 ProseMirror `#prompt-textarea`，2026-09 新版没有这个 id，只有 `form` 里的 `div.ProseMirror[contenteditable]` |
| 生成请求 | `POST /backend-api/f/conversation`（接力 SSE，回复走 WebSocket） |
| 回合 | 一个 `[data-turn-key]` 同时含用户和助手两条消息，各在 `[data-chatgpt-search-unit-key$=":user"|":assistant"]` 里 |
| 账号芯片 | `button[aria-haspopup=menu]`（英文 aria-label “Open profile menu”）是空的覆盖按钮，旁边的 `div.pointer-events-none` 里才是头像 img、名字、套餐；打开的菜单是按钮 `aria-controls` 指向的 `[role=menu]` |
| 首页标题 | 不可见的 `h1[aria-hidden=true]` 占位 + 可见的 `h1.inline`；取后者 |
| 发送/停止 | form 内 `button[aria-label="Send"|"Stop"]`，听写是 `Dictate` |
| Team 额度横幅 | `main > div.shrink-0 > aside[role=status][aria-live=polite].select-none`，标题 “A workspace member hit a limit”，说明 “Turn on auto-reload…”，按钮无 `aria-label`、类名含 `bg-primary-solid`；警告图标在 `.text-warning` |

### 6.2 旧壳（仍在 A/B）

`#stage-slideover-sidebar` / `#stage-sidebar-tiny-bar`、`[data-testid="accounts-profile-button"]`、`#thread`、`section|article[data-testid^="conversation-turn-"][data-turn="user|assistant"]`、`[data-message-id]`、`[data-message-author-role]`、`form[data-type="unified-composer"]`、`#prompt-textarea`（ProseMirror）、`#thread-bottom-container`、`button[data-testid="send-button"|"stop-button"]`、`html.dark`、`--text-primary` / `--main-surface-primary` / `--bg-primary`。

### 6.3 仍需在真实页面确认的点

以下在改版后没有可靠来源，重写时用“新旧并集 + 结构特征”兜底，验收时逐项核对：
1. 新壳输入框的 Send / Stop 按钮 testid 和 aria-label。
2. 新壳账号芯片内部结构（头像 `<img>` 或首字母圆、名字和套餐文字的层级）。
3. 新壳首页大标题的元素和类名。
4. 新壳对话内容列的最大宽度变量（是否仍是 `--thread-content-max-width`）。
5. 新壳里 “Thinking / Working” 状态行的结构。
6. 打开会话时页面自己发的是单数 `GET /conversation/{id}` 还是窗口化 `GET /conversations/{id}?num_turns=`。

---

## 7. 1.4.117 在改版后失效的主要原因（诊断）

1. **主题**：只认 `html.dark` 和旧 token，新壳用 `data-theme` 和 `--color-*`，面板、HUD 配色错乱。
2. **对话区**：以 `#thread` / `conversation-turn` / `[data-message-id]` 为主，新壳是 `[data-turn-key]` 虚拟列表 + 反向滚动容器，BetterNavigator、MessageTimestamps、RecentTopics 预览、生成检测的“最后一个助手回合”都失准。
3. **侧栏入口**：只挂一处；新壳展开侧栏和 rail 同时挂载、一个 `inert`，入口常挂在被 `inert` 的那一边，看起来点不动。
4. **生成检测**：主要靠 400ms 轮询 DOM（Stop 按钮、`aria-busy`、Thinking 文字）加大量补丁规则；新壳 Stop 按钮会被换成 Voice/Send，导致 favicon、通知、队列、侧栏转圈一起出错。
5. **选择器堆积**：每个插件各自维护一份宿主选择器并集（数百条），新壳一变就各自漏。

重写方向：宿主结构知识集中到一个适配层；生成状态由网络请求起、DOM（Stop 按钮、回合内 status）判定持续与结束；新旧两套壳并存支持；插件只消费宿主提供的语义接口。
