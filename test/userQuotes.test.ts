/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { registerPlugins, setPluginEnabled, startPhase } from "../sites/chatgpt/api/PluginManager";
import { writeSetting } from "../sites/chatgpt/api/Settings";
import UserQuotes from "../sites/chatgpt/plugins/userQuotes";
import { StartAt } from "../sites/chatgpt/utils/types";

registerPlugins([UserQuotes]);

afterEach(() => {
    setPluginEnabled(UserQuotes, false);
    writeSetting("UserQuotes", "enabled");
    writeSetting("UserQuotes", "italic", true);
    writeSetting("UserQuotes", "quotes", false);
    document.body.replaceChildren();
    document.adoptedStyleSheets = [];
});

describe("UserQuotes", () => {
    test("draws a left bar on quotes in your own message only", () => {
        document.body.innerHTML = [
            '<div data-chatgpt-search-unit-key="t:user"><blockquote>mine</blockquote></div>',
            '<div data-chatgpt-search-unit-key="t:assistant"><blockquote>theirs</blockquote></div>',
        ].join("");
        startPhase(StartAt.Init);
        const rule = typeof UserQuotes.styles === "function" ? UserQuotes.styles() : "";
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(rule);
        const mine = document.querySelector('[data-chatgpt-search-unit-key$=":user"] blockquote')!;
        const theirs = document.querySelector('[data-chatgpt-search-unit-key$=":assistant"] blockquote')!;
        expect(mine.matches('[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)')).toBe(true);
        expect(theirs.matches('[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)')).toBe(false);
        expect([...sheet.cssRules].map(item => item.cssText).join("\n")).toContain("border-inline-start");
        expect(rule).toContain("quotes:none");
    });

    test("styles user quotes on official conversation-role and user-message-bubble units", () => {
        const rule = typeof UserQuotes.styles === "function" ? UserQuotes.styles() : "";
        expect(rule).toContain('[data-conversation-role="user"] blockquote');
        expect(rule).toContain("[data-user-message-bubble] blockquote");
        const shell = document.createElement("div");
        shell.innerHTML = [
            '<div data-conversation-role="user"><blockquote id="role-quote">mine</blockquote></div>',
            '<div data-user-message-bubble="true"><blockquote id="bubble-quote">also mine</blockquote></div>',
            '<div data-conversation-role="assistant"><blockquote id="assistant-quote">theirs</blockquote></div>',
        ].join("");
        document.body.append(shell);
        const clauses = rule.split("{")[0];
        expect(document.getElementById("role-quote")!.matches(clauses)).toBe(true);
        expect(document.getElementById("bubble-quote")!.matches(clauses)).toBe(true);
        expect(document.getElementById("assistant-quote")!.matches(clauses)).toBe(false);
    });
});
