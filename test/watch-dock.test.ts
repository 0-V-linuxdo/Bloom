/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { describe, expect, test } from "bun:test";

// @ts-expect-error hook script ships as .mjs without a declaration file
import { debuggingPortFromArgs, isPlainNewLaunch } from "../scripts/app-inject/watch-dock.mjs";

describe("watch-dock", () => {
    test("reads a loopback debugging port from argv", () => {
        expect(debuggingPortFromArgs("/Applications/ChatGPT.app/Contents/MacOS/ChatGPT")).toBeNull();
        expect(
            debuggingPortFromArgs(
                "/Applications/ChatGPT.app/Contents/MacOS/ChatGPT --remote-debugging-address=127.0.0.1 --remote-debugging-port=44198",
            ),
        ).toBe(44198);
        expect(debuggingPortFromArgs("--remote-debugging-port=80")).toBeNull();
        expect(debuggingPortFromArgs("--remote-debugging-port=not-a-port")).toBeNull();
    });

    test("leaves an already-running session alone until a new pid appears", () => {
        expect(isPlainNewLaunch([47720], new Set([47720]))).toBe(false);
        expect(isPlainNewLaunch([48001], new Set([47720]))).toBe(true);
        expect(isPlainNewLaunch([], new Set())).toBe(false);
    });
});
