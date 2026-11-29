# Bloom++

Plugin host for chatgpt.com in the style of Void++ (`definePlugin`, `definePluginSettings`, PluginManager), built as a [Userscript++](https://github.com/0-V-linuxdo/UserscriptPP) site script. Version 2 is a clean-room rewrite against [docs/FEATURES.zh.md](docs/FEATURES.zh.md), which is the behaviour spec. Pull `v2` before any change; Tampermonkey never downgrades, so a release version must be higher than the one on `v2`.

The framework is not vendored. `scripts/prepare-framework.mjs` downloads the pinned public archive from `build-dependencies.json` (commit, `archiveUrl`, SHA-256 of the tarball and of upstream `package-lock.json`) into `.build-deps/UserscriptPP` (gitignored) and runs `npm ci`. `USPP_DIR` may point at another already-prepared tree. The script refuses to replace an existing dest. Do not modify, patch, or fork the extracted framework; adapt Bloom only through the public API (`U` factory, site adapter, plugins, `userscript.json`, `build --site-dir`).

## Layout

- `sites/chatgpt/`: web site adapter (`index.ts`, `userscript.json`, `runtime.ts`, `migrate.ts`). Feature plugins live in `sites/chatgpt/plugins/<name>/`. Shared host facades are `sites/chatgpt/host/` (web vs app at runtime). Web-only host code is `sites/chatgpt/web-host/`; the official ChatGPT.app host is `sites/chatgpt/app-host/`. API, components and utils stay next to the site (`sites/chatgpt/api`, `components`, `utils`).
- `sites/chatgpt-app/`: second site/entry that builds `userscript/Bloom.app.user.js` (`@match app://*/*`). Its `plugins/` folders re-export the shared plugin tree, omitting web-only plugins. The `@host` split is preserved via `#host/*` facades.
- `sites/chatgpt/api`: `Settings.ts` (legacy `BloomSettings` bag in `localStorage`, mirrored after migration into Userscript++ storage: `UserscriptPP:bloom:settings` / v2 per-plugin keys), `PluginManager.ts`.
- `sites/chatgpt/web-host` and `app-host`: the only places that know chatgpt.com / the app shell. `selectors.ts` holds the selectors for the 2026-09 shell and the old shell side by side. Plugins never keep their own copy of host selectors.
- `sites/chatgpt/components`: DOM controls, icons and `base.css` theme tokens (`--bloom-*`, read from ChatGPT's `--color-*` or old `--text-*` variables with fallbacks). Framework chrome may use `uspp-bloom-` prefixes; Bloom feature UI keeps the `bloom-` prefix.
- `sites/chatgpt/plugins/<name>/index.ts`, optional `styles.css`; `plugins/settings` is the Bloom++ panel and sidebar entry (registered with Userscript++ as `settings` so it does not collide with the framework `Settings` plugin). Hidden required plugins `_boot` and `_host` start host services and wait for hydration.
- `scripts/build.mjs` invokes the framework build (`node scripts/build.mjs --site-dir … --out userscript`) and still writes `Bloom.user.js`, `Bloom.latest.user.js`, `Bloom.update.user.js` through `Bloom.update5.user.js`, and `Bloom.app.user.js`. It also stages the Dock LaunchAgent inject copy when that path is already installed.

## Rules that keep chatgpt.com alive

chatgpt.com hydrates with `hydrateRoot(document)`. These broke earlier versions:

1. Never append to `<html>` and never insert into `<head>` before hydration. Styles go in `document.adoptedStyleSheets` (see `registerStyle`; a `<style>` after parsing is only the fallback), UI goes in `<body>`.
2. Insert nodes into `<body>` only after `StartAt.HostReady` (React has hydrated `<body>`, 8 s cap; it does not wait for DOMContentLoaded, which comes seconds later because chatgpt.com streams its HTML). Attribute marks such as `data-bloom-profile-*` may be set as soon as `<body>` exists (`whenBody`), because production React does not compare attributes when it hydrates. A node inserted into or before a host element that React has not hydrated yet is an extra node: React 19 throws #418, client-renders the whole root, strips `<html>` attributes (the dark theme flashes light) and rebuilds the sidebar. Every insert into a host element checks `isHydrated(el)` first (`host/ready.ts`, reads the `__reactFiber$` expando) and retries on the next mutation.
3. Never remove a React-owned node. The official favicon links are parked (`rel` renamed, `media="not all"`), never removed; the Bloom favicon link stays last in `<head>`.
4. Writes from observers are idempotent and batched per frame (`watchBody`, `frameScheduler`). Ignore mutations of Bloom's own nodes (`hostMutations`).
5. Hidden tabs get no `requestAnimationFrame` and Chrome throttles their timers to once a minute. `nextFrame` falls back to a timer, and HostReady still waits for hydration in a hidden tab; generation state runs on DOM mutations, network events and `every()` (a Worker ticker with a `setInterval` fallback), never on a lone `setTimeout`.
6. Wrap `fetch` once (`host/network.ts`), read `response.clone()` only, never change requests, never add requests or polling of `/backend-api/conversations`.

## Generation state

`host/generation.ts` is the single source for "ChatGPT is answering". It rises when `POST /backend-api/f/conversation` starts and stays true while that stream is open, while a Stop button (`aria-label="Stop"` in the 2026-09 shell) is visible or while a turn holds `[role=status][aria-busy=true]`. In the 2026-09 shell that request is a short relay stream the page aborts; the reply arrives over WebSocket, so a relay that ends before the DOM has shown the reply holds the state for a few seconds until the DOM takes over (a relay that ends after the DOM already showed it, as with short replies, holds nothing), and only a click on Stop counts as stopped. It emits `rise`, `fall` (`done`, `stopped`, `error`, `left`), `context` (with `migrated` for the first message moving `/` → `/c/{id}`) and `tick`. Leaving a chat mid-reply is `left`, never `done`. Plugins subscribe; they do not poll the DOM for Stop themselves.

## Code style

- New files start with the SPDX header that oxlint enforces. No other comments.
- Logger from `@utils/Logger`, never `console`.
- CSS classes use the `bloom-` prefix through `classNameFactory`. rem for spacing.
- Keep settings keys and defaults compatible with the table in `docs/FEATURES.zh.md` section 5.

## Live tests

Live tests on chatgpt.com use the Instant model, never Pro. Pick Instant in the model picker before sending any test message.

Live tests of `Bloom.app.user.js` in the ChatGPT desktop app run on GG's Mac through Cursor, started with `scripts/app-inject/ChatGPT-Bloom.command`. An agent that cannot reach the app ends each app change with a test brief GG can paste into Cursor. A check passes only on what a screenshot shows: computed styles, element sizes and synthetic CDP pointer events do not prove a visual fix. Hover checks need a real pointer, and every result is reported with before and after screenshots. Never call `Page.reload` on `app://`; it crashes the renderer. Dock launches of the official app are hooked by the user LaunchAgent `com.bloom.chatgpt-inject` (`scripts/app-inject/install-dock-hook.command`). It does not modify ChatGPT.app. A plain Dock open is quit with osascript and relaunched with the loopback CDP injector; an already-running plain session is left alone until the next launch. When the tests are done, quit ChatGPT with ⌘Q, then open it from the Dock (not with `open`, `ChatGPT-Bloom.command`, or `restart-chatgpt.applescript`) to confirm Bloom is attached.

Cursor sends every live test result itself to the Claude page open in GG's Helium browser, so GG never copies results by hand:

1. Before sending, check that the tab's address contains `thread=cmsg_017AtTsdKbc17NcacDEzVS8s4DVWVm38mEEPKe8Q1fB6jy`. Otherwise open `https://claude.ai/code/project/chan_017AtTsdKbc17NcacDEzVS8s?thread=cmsg_017AtTsdKbc17NcacDEzVS8s4DVWVm38mEEPKe8Q1fB6jy` first. Never send to another thread or to the project chat.
2. The first line is `Cursor live report: <version> <test name>`. Raw output such as JSON goes unchanged in a fenced code block.
3. Past about 8000 characters, split into messages headed `(1/3)`, `(2/3)` and so on, cutting only between lines.
4. Attach each screenshot as a PNG through the attachment button or by dropping it into the composer, with one line saying what it shows.
5. Confirm every message appears in the thread and none is left unsent in the composer.

When GG tells Cursor `继续`, Cursor opens that same thread, takes the four-backtick brief in Claude's latest reply, says in one line which brief it is about to run, runs it, and reports as above. It does not watch the thread or start a brief on its own.

## Checks before a push

```bash
bun run tsc && bun run lint && bun run lint:styles && bun test && bun run build && bun run e2e && bun run check:update-urls
```

Commit and push straight to `v2`. Never open a pull request and never work on a side branch.

Commit `userscript/*.user.js` with the source. The update URL stays `userscript/Bloom.update5.user.js` on `refs/heads/v2`. `@version` is plain `X.Y.Z`, because Violentmonkey `parseInt`s each dotted part.
