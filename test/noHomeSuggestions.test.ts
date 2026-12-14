/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { describe, expect, test } from "bun:test";

import plugin from "../sites/chatgpt/plugins/noHomeSuggestions";

const css = () => (typeof plugin.styles === "function" ? plugin.styles() : plugin.styles) ?? "";

describe("NoHomeSuggestions", () => {
    test("hides new-shell and classic prompt suggestions below the composer", () => {
        const styles = css();
        expect(styles).toContain("[data-home-suggestion-group]");
        expect(styles).toContain("[data-home-ambient-suggestions]");
        expect(styles).toContain("[data-merged-enterprise-suggestions]");
        expect(styles).toContain("[data-home-below-composer] :is([data-home-suggestion-id], [data-suggestion-index])");
        expect(styles).toContain('[data-testid="composer-suggestion-pills"]');
        expect(styles).toContain("display:none!important");
    });

    test("does not hide the [data-home-below-composer] landmark itself", () => {
        const styles = css();
        const selectors = styles.replaceAll(/\{[^}]*\}/g, "").split(",").map(s => s.trim());
        expect(selectors).not.toContain("[data-home-below-composer]");
    });
});
