/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import plugin from "../sites/chatgpt/plugins/streamerMode";

const css = () => (typeof plugin.styles === "function" ? plugin.styles() : plugin.styles);

describe("StreamerMode hover lift", () => {
    afterEach(() => {
        Object.assign(globalThis, { BLOOM_APP: false });
    });

    test("row :hover is a subject, so a title that is the row unblurs", () => {
        const styles = css();
        expect(styles).toContain("[data-app-action-sidebar-thread-row]:hover,");
        expect(styles).toContain("[data-app-action-sidebar-project-row]:hover,");
        expect(styles).toContain("[data-bloom-streamer-open]");
    });

    test("app headerTitle does not paint blur on sidebar title nodes", () => {
        Object.assign(globalThis, { BLOOM_APP: true });
        expect(css()).toContain("[data-thread-title]:not([data-app-action-sidebar-thread-row] *, [data-app-action-sidebar-project-row] *)");
        expect(css()).not.toMatch(/:is\(\[data-thread-title\],\[data-thread-title-trigger\]\)\{[^}]*blur\(6px\)/);
    });
});

describe("StreamerMode settings account coverage", () => {
    test("default CSS blurs official Settings account fields", () => {
        const styles = css();
        expect(styles).toContain("[data-bloom-settings-avatar]");
        expect(styles).toContain("[data-bloom-settings-name]");
        expect(styles).toContain("[data-bloom-settings-username]");
        expect(styles).toContain("[data-bloom-settings-email]");
        expect(styles).toContain("[data-bloom-settings-age]");
        expect(styles).toContain("[data-bloom-settings-plan]");
        expect(styles).toContain("#account-name");
        expect(styles).toContain("#account-username");
        expect(styles).toContain("#account-email");
        expect(styles).toContain("#account-plan");
        expect(styles).toContain("#account-age-verification");
        expect(styles).not.toContain("#account-delete");
    });
});
