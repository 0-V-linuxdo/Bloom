#!/usr/bin/env node
/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const node = process.execPath;
for (const script of ["embed-css.mjs", "write-plugin-mtime.mjs"]) {
    const r = spawnSync(node, [resolve(here, script)], { stdio: "inherit" });
    if (r.status) process.exit(r.status || 1);
}
