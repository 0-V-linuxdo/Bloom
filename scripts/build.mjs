#!/usr/bin/env node
/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Build Bloom++ as Userscript++ site scripts.
 * Invokes the pinned framework build with --site-dir only; does not edit
 * Userscript++ sources under .build-deps/UserscriptPP or USPP_DIR.
 *
 *   node scripts/build.mjs
 *   node scripts/build.mjs --dev
 *   node scripts/build.mjs --watch
 *   USPP_DIR=/path/to/pinned/UserscriptPP node scripts/build.mjs
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { prepareRelease } from "./release-output.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const isDev = args.includes("--dev");
const isWatch = args.includes("--watch");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const repo = "https://github.com/0-V-linuxdo/Bloom";
const raw = "https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2";
const REQUIRED_UPDATE = `${raw}/userscript/Bloom.update5.user.js`;

function frameworkDir() {
    const dest = resolve(process.env.USPP_DIR || join(root, ".build-deps/UserscriptPP"));
    if (!existsSync(join(dest, "scripts/build.mjs"))) {
        if (process.env.USPP_DIR) {
            throw new Error(`Userscript++ not found at ${dest}. Set USPP_DIR or run bun run prepare:framework.`);
        }
        const prepared = spawnSync(process.execPath, [join(root, "scripts/prepare-framework.mjs")], {
            stdio: "inherit",
            cwd: root,
        });
        if (prepared.status) process.exit(prepared.status || 1);
    }
    if (!existsSync(join(dest, "scripts/build.mjs"))) {
        throw new Error(`Userscript++ not found at ${dest}. Set USPP_DIR or run bun run prepare:framework.`);
    }
    return dest;
}

function generate() {
    const r = spawnSync(process.execPath, [join(root, "scripts/generate.mjs")], { stdio: "inherit", cwd: root });
    if (r.status) process.exit(r.status || 1);
}

function headerBlock(source) {
    const start = source.indexOf("// ==UserScript==");
    const end = source.indexOf("// ==/UserScript==");
    if (start < 0 || end < 0 || end <= start) throw new Error("missing UserScript header");
    return { start, end: end + "// ==/UserScript==".length, text: source.slice(start, end + "// ==/UserScript==".length) };
}

function headerValue(header, key) {
    const match = header.match(new RegExp(`^// @${key}\\s+(.*?)\\s*$`, "m"));
    return match?.[1] ?? "";
}

function headerValues(header, key) {
    return [...header.matchAll(new RegExp(`^// @${key}\\s+(.*?)\\s*$`, "mg"))].map(m => m[1]);
}

function formatHeader(fields) {
    const width = Math.max(...fields.map(([k]) => k.length)) + 2;
    const lines = fields.map(([k, v]) => (v === "" ? `// @${k}` : `// @${k.padEnd(width)}${v}`).trimEnd());
    return ["// ==UserScript==", ...lines, "// ==/UserScript=="].join("\n") + "\n";
}

function webHeader(frameworkHeader) {
    const grants = [...new Set([
        "GM_setClipboard",
        "GM_registerMenuCommand",
        "GM_notification",
        "GM_xmlhttpRequest",
        "unsafeWindow",
        ...headerValues(frameworkHeader, "grant"),
    ])];
    const connects = headerValues(frameworkHeader, "connect");
    const fields = [
        ["name", "Bloom++"],
        ["namespace", repo],
        ["version", pkg.version],
        ["description", "Void++-style plugin host for chatgpt.com. Tab favicon, input history, recent chats, reply notify, next-prompt queue, Recents status, wider thread, thread outline, message times, streamer blur, custom home greeting, custom sidebar identity, hide Share, Dictation, sidebar name, Download apps, upgrade CTAs, and ads."],
        ["author", pkg.author],
        ["homepageURL", repo],
        ["supportURL", `${repo}/issues`],
        ["icon", `${raw}/assets/logos/app-icon/bloom-icon.svg`],
        ["icon64", `${raw}/assets/logos/app-icon/bloom-icon-64.png`],
        ["match", "https://chatgpt.com/*"],
        ["match", "https://*.chatgpt.com/*"],
        ["match", "https://chat.openai.com/*"],
        ["run-at", "document-start"],
        ...grants.map(g => ["grant", g]),
        ...(connects.length ? connects.map(c => ["connect", c]) : [["connect", "*"]]),
        ["compatible", "chrome"],
        ["compatible", "firefox"],
        ["compatible", "edge"],
        ["license", "GPL-3.0-or-later"],
        ["downloadURL", REQUIRED_UPDATE],
        ["updateURL", REQUIRED_UPDATE],
    ];
    for (const key of ["inject-into", "sandbox", "noframes"]) {
        const value = headerValue(frameworkHeader, key);
        if (value !== "" || new RegExp(`^// @${key}\\s*$`, "m").test(frameworkHeader) || new RegExp(`^// @${key} `, "m").test(frameworkHeader)) {
            fields.push([key, value]);
        } else if (frameworkHeader.includes(`@${key}`)) {
            fields.push([key, value]);
        }
    }
    return formatHeader(fields);
}

function appHeader() {
    return formatHeader([
        ["name", "Bloom++ (ChatGPT app)"],
        ["namespace", repo],
        ["version", pkg.version],
        ["description", "Bloom++ host for the official ChatGPT macOS app. Injected over loopback CDP; not a web userscript."],
        ["author", pkg.author],
        ["homepageURL", repo],
        ["supportURL", `${repo}/issues`],
        ["match", "app://*/*"],
        ["run-at", "document-start"],
        ["grant", "none"],
        ["license", "GPL-3.0-or-later"],
    ]);
}

function rewriteHeader(source, header) {
    const block = headerBlock(source);
    return header + source.slice(block.end).replace(/^\n*/, "\n");
}

function packageRelease(source) {
    const notices = readFileSync(join(root, "THIRD_PARTY_NOTICES.md"), "utf8");
    const license = readFileSync(join(root, "LICENSE"), "utf8");
    const release = prepareRelease(source, notices, license);
    console.log(`Release packaging: ${release.report.removedStandaloneSourceComments} generated path comments removed; runtime tokens identical`);
    return release.code;
}

function invokeFramework(siteDir, outDir) {
    const uspp = frameworkDir();
    mkdirSync(outDir, { recursive: true });
    const buildArgs = [
        join(uspp, "scripts/build.mjs"),
        "--site-dir",
        siteDir,
        "--out",
        outDir,
        isDev ? "--dev" : "--prod",
        ...args.filter(a => a !== "--dev" && a !== "--watch" && a !== "--prod"),
    ];
    const r = spawnSync(process.execPath, buildArgs, { stdio: "inherit", cwd: root, env: { ...process.env } });
    if (r.status) process.exit(r.status || 1);
}

function stageAppInject(appOut) {
    if (process.env.BLOOM_SKIP_STAGE_APP) return;
    if (process.platform !== "darwin") return;
    const support = resolve(homedir(), "Library/Application Support/Bloom++");
    const stagedWatch = resolve(support, "scripts/app-inject/watch-dock.mjs");
    if (!existsSync(stagedWatch)) return;
    mkdirSync(resolve(support, "userscript"), { recursive: true });
    mkdirSync(resolve(support, "scripts/app-inject"), { recursive: true });
    copyFileSync(appOut, resolve(support, "userscript/Bloom.app.user.js"));
    copyFileSync(resolve(root, "scripts/app-inject/inject.mjs"), resolve(support, "scripts/app-inject/inject.mjs"));
    copyFileSync(resolve(root, "scripts/app-inject/watch-dock.mjs"), stagedWatch);
    console.log(`[Bloom++] synced Dock hook files to ${support}`);
}

function builtName(fileName) {
    return isDev ? `${fileName}.dev.user.js` : `${fileName}.user.js`;
}

function buildOnce() {
    generate();
    const out = join(root, "userscript");
    mkdirSync(out, { recursive: true });

    invokeFramework(join(root, "sites/chatgpt"), out);
    const webFile = join(out, builtName("Bloom"));
    if (!existsSync(webFile)) throw new Error(`Framework did not write ${webFile}`);
    let web = rewriteHeader(readFileSync(webFile, "utf8"), webHeader(headerBlock(readFileSync(webFile, "utf8")).text));
    if (!isDev) web = packageRelease(web);
    writeFileSync(webFile, web);
    if (!isDev) {
        for (const name of [
            "Bloom.latest.user.js",
            "Bloom.update.user.js",
            "Bloom.update2.user.js",
            "Bloom.update3.user.js",
            "Bloom.update4.user.js",
            "Bloom.update5.user.js",
        ]) writeFileSync(join(out, name), web);
        if (existsSync(join(out, "Bloom.user.js")) && webFile !== join(out, "Bloom.user.js")) {
            writeFileSync(join(out, "Bloom.user.js"), web);
        }
    }

    invokeFramework(join(root, "sites/chatgpt-app"), out);
    rmSync(join(out, "Bloom.meta.js"), { force: true });
    rmSync(join(out, "Bloom.app.meta.js"), { force: true });
    const appFile = join(out, builtName("Bloom.app"));
    if (!existsSync(appFile)) throw new Error(`Framework did not write ${appFile}`);
    let app = rewriteHeader(readFileSync(appFile, "utf8"), appHeader());
    if (!isDev) app = packageRelease(app);
    writeFileSync(appFile, app);

    console.log(`[Bloom++] wrote ${webFile} (${web.length} bytes)`);
    if (!isDev) {
        console.log(`[Bloom++] wrote userscript/Bloom.latest.user.js and Bloom.update.user.js through Bloom.update5.user.js`);
    }
    console.log(`[Bloom++] wrote ${appFile} (${app.length} bytes)`);
    if (!isDev) stageAppInject(appFile);
}

if (isWatch) {
    const { watch } = await import("node:fs");
    let timer = 0, running = false, again = false;
    const run = async () => {
        if (running) { again = true; return; }
        running = true;
        try { buildOnce(); } catch (e) { console.error(`[Bloom++] watch build failed: ${e.message}`); }
        running = false;
        if (again) { again = false; run(); }
    };
    await run();
    for (const dir of [join(root, "sites"), join(root, "scripts")]) {
        watch(dir, { recursive: true }, (_, file) => {
            if (file && /(^|[\\/])(node_modules|\.build-deps|dist)([\\/]|$)/.test(file)) return;
            if (file && /\.css\.js$/.test(file)) return;
            clearTimeout(timer);
            timer = setTimeout(run, 150);
        });
    }
    console.log("[Bloom++] watching sites/ and scripts/");
} else {
    buildOnce();
}
