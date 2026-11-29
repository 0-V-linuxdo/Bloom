# Bloom++

English · [中文](README.zh.md)

A [Void++](https://github.com/0-V-linuxdo/Void)-style **plugin host** for `chatgpt.com`. One userscript, toggleable plugins, settings in the account menu.

Version **2.0.0** is a clean-room rewrite for ChatGPT's 2026-09 redesign. It supports both the redesigned shell and the older one that is still in A/B. The feature spec it was written against is [docs/FEATURES.zh.md](docs/FEATURES.zh.md). Settings from 1.4.x are kept (same `BloomSettings` store and keys).

Plugins:

| Plugin | Default | What it does |
| --- | --- | --- |
| ChatStateFavicons | On | Tab favicon reflects chat state (streaming / done / ready / error) with five overlay styles. Idle keeps the official ChatGPT icon. |
| InputHistory | On | Recall previous prompts with Arrow Up / Arrow Down, like a shell. |
| NoShareLink | Off | Hide the conversation header Share button and the project Share button. CSS-only. |
| NoDictation | Off | Hide the composer Dictation (speech-to-text) button. Does not hide Voice mode. CSS-only. |
| NoSidebarIdentity | On | Hide the display name next to the sidebar avatar. Optional: enlarge Plus/Pro/Free type, or collapse the empty name line so the plan sits on the avatar midline. CSS-only. |
| NoSidebarNewChat | On | Hide the full-width New chat capsule under the sidebar header. The Recents plus and the rail stay. CSS plus a text mark, like Cleaner’s Invite hide. |
| CustomSidebarIdentity | Off | Replace the sidebar avatar and display name. Empty fields keep the official values. Paste or crop an image; optional account-menu header. |
| RecentTopics | On | Switch recently opened chats with Ctrl+` (title + last-turn preview). |
| Cleaner | On | Hide Download apps, the composer “can make mistakes” notice, upgrade CTAs, locked models, home GPT promo, Free ads, and the Team “Turn on auto-reload” banner. CSS-only. |
| ResponseNotification | On | Sound + browser notification when a reply finishes. Default: only when the tab is hidden. |
| PromptQueue | Off | Queue follow-up prompts while a reply is streaming. Enter appends; the head sends after this turn. Each item keeps the model that was selected, the picker stays when switching chats, and a refresh or another tab restores the unsent queue. Only one tab sends it. |
| StarChats | On | Star a message from its toolbar. The star left of the top-right menu opens this chat's list. Nothing is added to the sidebar. |
| BetterQuotes | On | Click a quote to jump to the passage, and the badge to jump back. The composer quote card stays when you switch chats and come back. |
| UserQuotes | On | Left bar on quoted lines in your own messages. CSS-only. |
| TemporaryChat | On | Optional: New chat opens a temporary chat. No extra sidebar button. |
| WiderChat | On | Widen the thread and composer (slider 40–96 rem, default 64). CSS-only. |
| ComposerOpacity | On | Composer background opacity and blur, so the thread can show through the input bar. CSS-only. |
| BetterNavigator | On | Notion-style outline of the open chat, including turns ChatGPT has not mounted yet. Ticks sit on the chat column, centered between the thread and the composer. Hover the ticks, click or ↑/↓ to jump. A dashed tick marks the reply still streaming. |
| MessageTimestamps | On | Show when each turn was sent, from the conversation JSON ChatGPT already loads. |
| StreamerMode | Off | Blur Recents titles, the header chat name, project names, the account chip, and account identity on the official Settings page. CSS-only. Hover a Recents / switcher row to peek. |
| SidebarIdentityOpacity | On | Fade the account row in the bottom-left of the sidebar (default 50%). The avatar, custom or not, stays at full opacity unless you turn on fadeAvatar. Hover brings the row back. CSS-only. |
| GreetingCustomizer | Off | Replace the home greeting with your own texts. Rotate on each visit, a timer, or a click. A project home composer shows the first line. |

The product name is **Bloom++**. The GitHub repository is `Bloom`. Nothing in the brand string is `ChatGPT`.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey.
2. Open [`userscript/Bloom.update5.user.js`](https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/main/userscript/Bloom.update5.user.js).
3. Confirm install. Reload `chatgpt.com`.
4. Click your avatar in the left sidebar and pick **Bloom++** at the top of the account menu. Tampermonkey / Violentmonkey → **Bloom++ settings** also opens the panel (second click closes it). The panel opens as a centered dialog. Like Void++, the sidebar shows no button until you point at your profile: **Bloom++** then appears right on top of it at once, in both the expanded sidebar and the collapsed rail. Drag it sideways to move it (default: right edge); **Settings → Reset position** puts it back. Turn on **Settings → showSidebarEntry** to keep it shown.

Prefer Tampermonkey / Violentmonkey **Check for updates** after this install — that keeps the same script UUID and the settings store. Auto-update uses `Bloom.update5.user.js` on `raw.githubusercontent.com/.../refs/heads/main/...`. If the dashboard shows red “获取更新信息失败”, or “脚本已更新” stays on an older `@version`, Fastly is serving a stale or unreadable `Bloom.update4.user.js` / `Bloom.update3.user.js` / `Bloom.update2.user.js` / `Bloom.update.user.js` / `Bloom.latest.user.js` / `Bloom.user.js`: open the `Bloom.update5.user.js` raw link or [`releases/latest/download/Bloom.update5.user.js`](https://github.com/0-V-linuxdo/Bloom/releases/latest/download/Bloom.update5.user.js). Only remove an old copy if you have two Bloom++ entries. Settings live in this site’s `localStorage`, so uninstalling or reinstalling the userscript keeps them; clearing chatgpt.com site data removes them. Do not use `.../Bloom/main/userscript/Bloom.user.js`, `.../refs/heads/main/userscript/Bloom.user.js`, `.../Bloom.latest.user.js`, `.../Bloom.update.user.js`, `.../Bloom.update2.user.js`, `.../Bloom.update3.user.js`, or `.../Bloom.update4.user.js` (Fastly can keep an old script). Do not use jsDelivr `@heads/main` (7-day cache). Do not use `github.com/.../raw/refs/heads/...` (returns HTML).

The settings shell **follows chatgpt.com's own theme**. ChatStateFavicons **keeps the official ChatGPT tab icon while idle**; overlays (white blossom PNG, dark halo) appear only for streaming / done / ready / error.

## Build and test

```bash
bun install
bun run prepare:framework   # once: pin Userscript++ into .build-deps/ (see build-dependencies.json)
bun run build               # userscript/Bloom.user.js, update copies, and Bloom.app.user.js
bun run tsc
bun run lint
bun run lint:styles
bun test                    # unit tests on fixtures of both ChatGPT shells
bun run e2e                 # Chromium against a local mock ChatGPT page
```

`bun run build` prepares the framework automatically when `.build-deps/UserscriptPP` is missing. `USPP_DIR` can point at another already-prepared copy. The framework tree is not committed.

## Architecture

Bloom++ is a [Userscript++](https://github.com/0-V-linuxdo/UserscriptPP) site script (the same integration pattern as [GG++](https://github.com/0-V-linuxdo/GGPP)). The pinned framework commit and archive hashes are in `build-dependencies.json` and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

- `sites/chatgpt/`: web site adapter, plugins, settings migration, and shared API / components / utils. Host code for chatgpt.com is `web-host/`; `#host/*` switches to `app-host/` in the official ChatGPT app.
- `sites/chatgpt-app/`: second entry that emits `userscript/Bloom.app.user.js` for loopback CDP inject (`@match app://*/*`).
- `sites/chatgpt/api`: settings store and the plugin manager. Existing `BloomSettings` in `localStorage` is imported once into Userscript++ storage (`UserscriptPP:bloom:settings` and the v2 per-plugin keys) and still written through so old keys keep working.
- `sites/chatgpt/web-host`: everything Bloom++ knows about chatgpt.com, in one place. Selectors for both shells, routing, the composer, the thread, the sidebar, and a read-only observation of the page's own conversation and reply-stream responses (the Userscript++ network hook, or Bloom's `fetch` tap in tests). `generation.ts` turns those into rise and fall events that the favicon, notification, queue and Recents status plugins share.
- `sites/chatgpt/components`: small DOM controls and icons, themed from ChatGPT's own CSS variables.
- `sites/chatgpt/plugins`: one folder per plugin, each built with `definePlugin` and `definePluginSettings` as in Void++, registered through the Userscript++ plugin API.

The script runs at `document-start` so the network hook sees the first conversation request. Styles use `document.adoptedStyleSheets`. Nodes are inserted into `<body>` only after ChatGPT has hydrated (site `ready` / `StartAt.HostReady`).

## License

[GPL-3.0-or-later](LICENSE). Plugin model from [Void++](https://github.com/0-V-linuxdo/Void) (GPL-3.0-or-later). Favicon states follow [Chat-State-Favicons](https://github.com/0-V-linuxdo/Chat-State-Favicons) (MIT).
