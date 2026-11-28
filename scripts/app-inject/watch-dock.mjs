/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, openSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";

const APP = "/Applications/ChatGPT.app";
const EXPECTED_ID = "com.openai.codex";
const EXPECTED_TEAM = "2DC432GLL2";
const POLL_MS = 250;
const QUIT_WAIT_MS = 20_000;
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const injectJs = resolve(here, "inject.mjs");
const userscript = resolve(root, "userscript/Bloom.app.user.js");
const logDir = resolve(process.env.HOME ?? "", "Library/Logs/Bloom++");

export function debuggingPortFromArgs(args) {
    const match = String(args).match(/--remote-debugging-port=(\d+)/);
    if (!match) return null;
    const port = Number(match[1]);
    if (!Number.isInteger(port) || port < 1024 || port > 65535) return null;
    return port;
}

export function isPlainNewLaunch(pids, ignoredPids) {
    return pids.some(pid => !ignoredPids.has(pid));
}

function log(message) {
    console.log(`[Bloom++] ${message}`);
}

function run(file, args, options = {}) {
    return execFileSync(file, args, { encoding: "utf8", ...options }).trim();
}

function runCodesignTeam() {
    const result = spawnSync("/usr/bin/codesign", ["-dv", "--verbose=4", APP], { encoding: "utf8" });
    return `${result.stdout ?? ""}${result.stderr ?? ""}`;
}

export function listChatGPTPids() {
    try {
        return run("/usr/bin/pgrep", ["-x", "ChatGPT"]).split(/\s+/).filter(Boolean).map(Number).filter(Number.isInteger);
    } catch {
        return [];
    }
}

export function processArgs(pid) {
    try {
        return run("/bin/ps", ["-o", "args=", "-p", String(pid)]);
    } catch {
        return "";
    }
}

export function injectorPidsForPort(port) {
    try {
        const needle = `${injectJs} ${port}`;
        const pids = [];
        for (const line of run("/bin/ps", ["-axo", "pid=,args="]).split("\n")) {
            const trimmed = line.trim();
            const space = trimmed.indexOf(" ");
            if (space < 0) continue;
            const pid = Number(trimmed.slice(0, space));
            const args = trimmed.slice(space + 1);
            if (Number.isInteger(pid) && args.includes(needle)) pids.push(pid);
        }
        return pids;
    } catch {
        return [];
    }
}

function officialAppOk() {
    if (!existsSync(APP) || !existsSync(userscript) || !existsSync(injectJs)) return false;
    try {
        const identifier = run("/usr/bin/plutil", [
            "-extract",
            "CFBundleIdentifier",
            "raw",
            "-o",
            "-",
            `${APP}/Contents/Info.plist`,
        ]);
        if (identifier !== EXPECTED_ID) return false;
        execFileSync("/usr/bin/codesign", ["--verify", "--deep", "--strict", APP], { stdio: "pipe" });
        const team = /TeamIdentifier=(\S+)/.exec(runCodesignTeam())?.[1] ?? "";
        return team === EXPECTED_TEAM;
    } catch {
        return false;
    }
}

function pickPort() {
    for (let i = 0; i < 30; i++) {
        const tryPort = 40000 + Math.floor(Math.random() * 20000);
        try {
            execFileSync("/usr/sbin/lsof", ["-nP", `-iTCP:${tryPort}`, "-sTCP:LISTEN"], { stdio: "pipe" });
        } catch {
            return tryPort;
        }
    }
    return null;
}

async function quitChatGPT() {
    try {
        execFileSync("/usr/bin/osascript", ["-e", 'tell application id "com.openai.codex" to quit'], { stdio: "pipe" });
    } catch {
        /* already quitting or prompt shown */
    }
    const deadline = Date.now() + QUIT_WAIT_MS;
    while (Date.now() < deadline) {
        if (listChatGPTPids().length === 0) return true;
        await sleep(250);
    }
    return listChatGPTPids().length === 0;
}

function startInjector(port) {
    if (injectorPidsForPort(port).length > 0) return;
    mkdirSync(logDir, { recursive: true });
    const fd = openSync(resolve(logDir, "cdp-inject.log"), "a");
    const child = spawn(process.execPath, [injectJs, String(port)], {
        detached: true,
        stdio: ["ignore", fd, fd],
    });
    child.unref();
    log(`started injector on 127.0.0.1:${port} pid ${child.pid}`);
}

function launchWithBloom() {
    const port = pickPort();
    if (port == null) {
        log("could not find a free loopback port");
        return null;
    }
    execFileSync("/usr/bin/open", [
        "-na",
        APP,
        "--args",
        "--remote-debugging-address=127.0.0.1",
        `--remote-debugging-port=${port}`,
    ]);
    startInjector(port);
    return port;
}

async function hookNewPlainLaunch() {
    if (!officialAppOk()) {
        log("refusing to hook: official ChatGPT.app or Bloom.app.user.js is missing or invalid");
        return false;
    }
    log("plain Dock/open launch detected; quitting so Bloom++ can attach");
    const ok = await quitChatGPT();
    if (!ok) {
        log("ChatGPT did not quit (dialog cancelled?); leaving this session alone");
        return false;
    }
    const port = launchWithBloom();
    if (port == null) return false;
    const deadline = Date.now() + QUIT_WAIT_MS;
    while (Date.now() < deadline) {
        const pids = listChatGPTPids();
        if (pids.some(pid => debuggingPortFromArgs(processArgs(pid)) === port)) {
            log(`relaunched official ChatGPT with 127.0.0.1:${port}`);
            return true;
        }
        await sleep(250);
    }
    log("ChatGPT did not come back with a debugging port");
    return false;
}

async function main() {
    mkdirSync(logDir, { recursive: true });
    const ignoredPids = new Set(listChatGPTPids());
    if (ignoredPids.size) log(`watching; leaving already-running session alone (${[...ignoredPids].join(", ")})`);
    else log("watching for official ChatGPT launches");
    let busy = false;
    for (;;) {
        const pids = listChatGPTPids();
        if (pids.length === 0) {
            ignoredPids.clear();
            await sleep(POLL_MS);
            continue;
        }
        const argsByPid = new Map(pids.map(pid => [pid, processArgs(pid)]));
        for (const [, args] of argsByPid) {
            const port = debuggingPortFromArgs(args);
            if (port != null) startInjector(port);
        }
        const fresh = pids.filter(pid => !ignoredPids.has(pid));
        const needsHook = fresh.some(pid => debuggingPortFromArgs(argsByPid.get(pid) ?? "") == null);
        if (!busy && needsHook) {
            busy = true;
            const hooked = await hookNewPlainLaunch();
            if (!hooked) {
                for (const pid of listChatGPTPids()) ignoredPids.add(pid);
            }
            busy = false;
        }
        await sleep(POLL_MS);
    }
}

const entry = process.argv[1] ? resolve(process.argv[1]) : "";
if (entry === fileURLToPath(import.meta.url)) {
    await main();
}
