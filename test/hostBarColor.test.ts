/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, test } from "bun:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

describe("host bar colors", () => {
    test("Bloom tokens fall back through host and app color variables", () => {
        const baseCss = read("sites/chatgpt/components/base.css");
        expect(baseCss).toContain("--color-text-tertiary");
        expect(baseCss).toContain("--app-color-text-foreground-tertiary");
        expect(baseCss).toContain("--app-color-background-button-secondary-hover");
    });

    test("action-bar stars rest on the host tertiary token", () => {
        const styles = read("sites/chatgpt/plugins/starChats/styles.css");
        expect(styles).toContain("color: var(--bloom-fg-3)");
        expect(styles).toContain("#ff7a17");
    });

    test("the rail Bloom entry rests on the host tertiary token", () => {
        const styles = read("sites/chatgpt/plugins/settings/styles.css");
        expect(styles).toContain(".bloom-entry-rail .bloom-entry-button");
        expect(styles).toContain("color: var(--bloom-fg-3)");
    });

    test("the always-visible rail entry uses the official icon-button hover plate", () => {
        const styles = read("sites/chatgpt/plugins/settings/styles.css");
        expect(styles).toContain(".bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button::before");
        expect(styles).toContain("border-radius: var(--radius-md, 0.5rem)");
        expect(styles).toContain("color: var(--color-text-emphasis, var(--bloom-fg))");
        expect(styles).toContain("transition: opacity 0.15s, color 0.15s");
        expect(styles).toContain("transition: opacity 0.15s, background-color 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s");
        expect(styles).toContain(".bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button:hover");
        expect(styles).toContain("background-color: transparent");
    });

    test("header and action stars use the official icon-button hover plate", () => {
        const styles = read("sites/chatgpt/plugins/starChats/styles.css");
        expect(styles).toContain("button.bloom-star-chats-star::before");
        expect(styles).toContain("button.bloom-star-chats-toggle::before");
        expect(styles).toContain("border-radius: var(--radius-md, 0.5rem)");
        expect(styles).toContain('button.bloom-star-chats-toggle[data-place="header"]');
        expect(styles).toContain("border-radius: 9999px");
        expect(styles).toContain("color: var(--color-text-emphasis, var(--bloom-fg))");
        expect(styles).toContain("transition: opacity 0.15s, color 0.15s");
    });
});
