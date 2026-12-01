#!/usr/bin/env node
/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "sites/chatgpt/utils/pluginMtime.ts");
const SKIP_SUBJECT = /^(chore|brand|docs|ci|style|test|build)([:(]|$)/i;

function gitUpdatedAt(...relDirs) {
    try {
        let log = "";
        for (const relDir of relDirs) {
            try {
                log += execFileSync("git", ["log", "--follow", "--format=%ct%x09%s", "--", relDir], {
                    cwd: root,
                    encoding: "utf8",
                    stdio: ["ignore", "pipe", "ignore"],
                });
            } catch { /* missing path */ }
        }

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
    const pluginsRoot = resolve(root, "sites/chatgpt/plugins");
    for (const entry of readdirSync(pluginsRoot, { withFileTypes: true })) {
        if (entry.name.startsWith(".")) continue;
        if (!entry.isDirectory()) continue;
        if (entry.name.startsWith("_")) continue;
        const rel = join("sites/chatgpt/plugins", entry.name);
        const indexPath = ["index.ts", "index.tsx"].map(f => resolve(root, rel, f)).find(existsSync);
        if (!indexPath) continue;
        const name = pluginNameFromIndex(indexPath);
        if (!name) continue;
        const legacy = rel.replace(/^sites\/chatgpt\/plugins\//, "src/plugins/");
        const t = gitUpdatedAt(rel, legacy, legacy.replace(/^src\/plugins\//, "src/plugins/_core/"))
            || Math.round(statSync(indexPath).mtimeMs);
        if (t) stamps[name] = t;
    }
    return stamps;
}

const stamps = collectPluginUpdatedAt();
const names = Object.keys(stamps).sort();
if (!process.argv.includes("--quiet")) console.log(`[Bloom++] plugin.updatedAt ${names.length}: ${names.join(", ")}`);
const body = Object.entries(stamps)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, t]) => `    ${JSON.stringify(name)}: ${t},`)
    .join("\n");
const source = `/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const PLUGIN_UPDATED_AT: Record<string, number> = {
${body}
};
`;
writeFileSync(out, source);
