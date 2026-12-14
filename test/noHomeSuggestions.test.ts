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
        expect(styles).toContain('[class*="group/home-suggestions"]');
        expect(styles).toContain('[class*="group/home-suggestion-list-item"]');
        expect(styles).toContain("[data-home-below-composer] :is([data-home-suggestion-id], [data-suggestion-index], [data-suggestion])");
        expect(styles).toContain('[data-home-below-composer] div:has(> [class*="group/home-suggestion-list-item"])');
        expect(styles).toContain('[data-testid="composer-suggestion-pills"]');
        expect(styles).toContain("display:none!important");
    });

    test("hides suggestion lists even when navigationGroup omits data-home-suggestion-group", () => {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(css());
        document.adoptedStyleSheets = [sheet];
        document.body.innerHTML = [
            '<div data-home-below-composer="">',
            '  <div class="wrapper">',
            '    <section class="group/home-suggestions relative flex">',
            '      <div class="flex flex-col min-h-32">',
            '        <div class="group/home-suggestion-list-item"><button type="button">Create an image or sticker</button></div>',
            "      </div>",
            "    </section>",
            "  </div>",
            "</div>",
        ].join("");
        const below = document.querySelector<HTMLElement>("[data-home-below-composer]")!;
        const section = document.querySelector<HTMLElement>("section")!;
        const item = document.querySelector<HTMLElement>('[class*="home-suggestion-list-item"]')!;
        expect(getComputedStyle(below).display).not.toBe("none");
        expect(getComputedStyle(section).display).toBe("none");
        expect(getComputedStyle(item).display).toBe("none");
        document.body.replaceChildren();
        document.adoptedStyleSheets = [];
    });

    test("does not hide the [data-home-below-composer] landmark itself", () => {
        const styles = css();
        const selectors = styles.replaceAll(/\{[^}]*\}/g, "").split(",").map(s => s.trim());
        expect(selectors).not.toContain("[data-home-below-composer]");
    });
});
