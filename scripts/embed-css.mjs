#!/usr/bin/env node
/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Emit <name>.css.js next to each CSS file so the Userscript++ build (no CSS
 * text loader) can import styles as strings. Source of truth remains the .css.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const sites = join(root, "sites");

function walk(dir, acc = []) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) walk(path, acc);
        else if (entry.isFile() && entry.name.endsWith(".css") && !entry.name.endsWith(".css.js")) acc.push(path);
    }
    return acc;
}

for (const cssPath of walk(sites)) {
    const css = readFileSync(cssPath, "utf8");
    const out = `${cssPath}.js`;
    const body = `export default ${JSON.stringify(css)};\n`;
    let prev = "";
    try { prev = readFileSync(out, "utf8"); } catch { /* missing */ }
    if (prev !== body) writeFileSync(out, body);
}

if (process.argv.includes("--verbose")) {
    console.log(`[Bloom++] embed-css: ${walk(sites).length} modules under ${relative(root, sites)}`);
}
