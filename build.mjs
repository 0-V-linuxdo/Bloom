/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as esbuild from "esbuild";
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(resolve(here, "package.json"), "utf8"));
const isDev = process.argv.includes("--dev");
const isWatch = process.argv.includes("--watch");
const repo = "https://github.com/0-V-linuxdo/Bloom";
const raw = "https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2";

const header = `// ==UserScript==
// @name         Bloom++
// @namespace    ${repo}
// @version      ${pkg.version}
// @description  Void++-style plugin host for chatgpt.com. Tab favicon, input history, recent chats, reply notify, next-prompt queue, Recents status, wider thread, thread outline, message times, streamer blur, custom home greeting, custom sidebar identity, hide Share, Dictation, sidebar name, Download apps, upgrade CTAs, and ads.
// @author       ${pkg.author}
// @homepageURL  ${repo}
// @supportURL   ${repo}/issues
// @icon         ${raw}/assets/logos/app-icon/bloom-icon.svg
// @icon64       ${raw}/assets/logos/app-icon/bloom-icon-64.png
// @match        https://chatgpt.com/*
// @match        https://*.chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      *
// @compatible   chrome
// @compatible   firefox
// @compatible   edge
// @license      GPL-3.0-or-later
// @downloadURL  ${raw}/userscript/Bloom.update5.user.js
// @updateURL    ${raw}/userscript/Bloom.update5.user.js
// ==/UserScript==
`;

const appHeader = `// ==UserScript==
// @name         Bloom++ (ChatGPT app)
// @namespace    ${repo}
// @version      ${pkg.version}
// @description  Bloom++ host for the official ChatGPT macOS app. Injected over loopback CDP; not a web userscript.
// @author       ${pkg.author}
// @homepageURL  ${repo}
// @supportURL   ${repo}/issues
// @match        app://*/*
// @run-at       document-start
// @grant        none
// @license      GPL-3.0-or-later
// ==/UserScript==
`;

const outfile = resolve(here, "userscript/Bloom.user.js");
const latestOut = resolve(here, "userscript/Bloom.latest.user.js");
const updateOut = resolve(here, "userscript/Bloom.update.user.js");
const update2Out = resolve(here, "userscript/Bloom.update2.user.js");
const update3Out = resolve(here, "userscript/Bloom.update3.user.js");
const update4Out = resolve(here, "userscript/Bloom.update4.user.js");
const update5Out = resolve(here, "userscript/Bloom.update5.user.js");
const appOut = resolve(here, "userscript/Bloom.app.user.js");
mkdirSync(dirname(outfile), { recursive: true });

const SKIP_SUBJECT = /^(chore|brand|docs|ci|style|test|build)([:(]|$)/i;

function gitUpdatedAt(relDir) {
    try {
        const log = execFileSync("git", ["log", "--format=%ct%x09%s", "--", relDir], {
            cwd: here,
            encoding: "utf8",
            stdio: ["ignore", "pipe", "ignore"],
        });
        for (const line of log.split("\n")) {
            const tab = line.indexOf("\t");
            if (tab < 0) continue;
            const sec = Number(line.slice(0, tab));
            const subject = line.slice(tab + 1).trim();
            if (!Number.isFinite(sec) || !sec) continue;
            if (SKIP_SUBJECT.test(subject)) continue;
            return sec * 1000;
        }
    } catch {
        return 0;
    }
    return 0;
}

function pluginNameFromIndex(indexPath) {
    if (!existsSync(indexPath)) return null;
    const text = readFileSync(indexPath, "utf8");
    const m = text.match(/export default definePlugin\(\{\s*name:\s*"([^"]+)"/);
    return m?.[1] ?? null;
}

function collectPluginUpdatedAt() {
    const stamps = {};
    const pluginsRoot = resolve(here, "src/plugins");
    for (const entry of readdirSync(pluginsRoot, { withFileTypes: true })) {
        if (entry.name.startsWith(".")) continue;
        if (entry.name === "_core") {
            const settingsDir = join("src/plugins/_core/settings");
            const name = pluginNameFromIndex(resolve(here, settingsDir, "index.ts"));
            if (name) {
                const t = gitUpdatedAt(settingsDir);
                if (t) stamps[name] = t;
            }
            continue;
        }
        if (!entry.isDirectory()) continue;
        const rel = join("src/plugins", entry.name);
        const indexPath = ["index.ts", "index.tsx"]
            .map(f => resolve(here, rel, f))
            .find(existsSync);
        if (!indexPath) continue;
        const name = pluginNameFromIndex(indexPath);
        if (!name) continue;
        const t = gitUpdatedAt(rel);
        if (t) stamps[name] = t;
    }
    return stamps;
}

function pluginMtimeSource() {
    const stamps = collectPluginUpdatedAt();
    const names = Object.keys(stamps).sort();
    console.log(`[Bloom++] plugin.updatedAt ${names.length}: ${names.join(", ")}`);
    const body = Object.entries(stamps)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, t]) => `    ${JSON.stringify(name)}: ${t},`)
        .join("\n");
    return `/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const PLUGIN_UPDATED_AT: Record<string, number> = {
${body}
};
`;
}

const mtimePlugin = {
    name: "plugin-mtime",
    setup(build) {
        const filter = /src[\\/]utils[\\/]pluginMtime\.ts$/;
        build.onLoad({ filter }, () => ({
            contents: pluginMtimeSource(),
            loader: "ts",
        }));
    },
};

const appHostPlugin = {
    name: "app-host",
    setup(build) {
        build.onResolve({ filter: /^@host\// }, args => ({
            path: resolve(here, "src/app/host", `${args.path.slice("@host/".length)}.ts`),
        }));
    },
};

const shared = {
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2022",
    loader: { ".css": "text" },
    minify: !isDev,
    sourcemap: isDev,
    logLevel: "info",
};

const webOptions = {
    ...shared,
    entryPoints: [resolve(here, "src/index.ts")],
    outfile,
    define: { BLOOM_VERSION: JSON.stringify(pkg.version), BLOOM_APP: "false" },
    banner: { js: `${header}\n/* Bloom++ v${pkg.version}. SPDX-License-Identifier: GPL-3.0-or-later */\n` },
    plugins: [mtimePlugin],
};

const appOptions = {
    ...shared,
    entryPoints: [resolve(here, "src/app/index.ts")],
    outfile: appOut,
    define: { BLOOM_VERSION: JSON.stringify(pkg.version), BLOOM_APP: "true" },
    banner: { js: `${appHeader}\n/* Bloom++ v${pkg.version} ChatGPT app host. SPDX-License-Identifier: GPL-3.0-or-later */\n` },
    plugins: [mtimePlugin, appHostPlugin],
};

if (isWatch) {
    const ctx = await esbuild.context(webOptions);
    await ctx.watch();
    console.log("[Bloom++] watching");
} else {
    await esbuild.build(webOptions);
    const built = readFileSync(outfile, "utf8");
    writeFileSync(outfile, built);
    writeFileSync(latestOut, built);
    writeFileSync(updateOut, built);
    writeFileSync(update2Out, built);
    writeFileSync(update3Out, built);
    writeFileSync(update4Out, built);
    writeFileSync(update5Out, built);
    await esbuild.build(appOptions);
    const appBuilt = readFileSync(appOut, "utf8");
    console.log(`[Bloom++] wrote ${outfile}, ${latestOut}, ${updateOut}, ${update2Out}, ${update3Out}, ${update4Out}, and ${update5Out} (${built.length} bytes)`);
    console.log(`[Bloom++] wrote ${appOut} (${appBuilt.length} bytes)`);
    if (process.platform === "darwin") {
        const support = resolve(homedir(), "Library/Application Support/Bloom++");
        const stagedWatch = resolve(support, "scripts/app-inject/watch-dock.mjs");
        if (existsSync(stagedWatch)) {
            mkdirSync(resolve(support, "userscript"), { recursive: true });
            mkdirSync(resolve(support, "scripts/app-inject"), { recursive: true });
            copyFileSync(appOut, resolve(support, "userscript/Bloom.app.user.js"));
            copyFileSync(resolve(here, "scripts/app-inject/inject.mjs"), resolve(support, "scripts/app-inject/inject.mjs"));
            copyFileSync(resolve(here, "scripts/app-inject/watch-dock.mjs"), stagedWatch);
            console.log(`[Bloom++] synced Dock hook files to ${support}`);
        }
    }
}
