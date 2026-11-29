/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { registerPlugins, setPluginEnabled, startPhase } from "../sites/chatgpt/api/PluginManager";
import { writeSetting } from "../sites/chatgpt/api/Settings";
import NoSidebarNewChat from "../sites/chatgpt/plugins/noSidebarNewChat";
import { StartAt } from "../sites/chatgpt/utils/types";
import appPlugins from "../sites/chatgpt-app/plugins";

registerPlugins([NoSidebarNewChat]);

const HEADER = `
<nav role="navigation" aria-label="Home">
  <div class="header relative z-10">
    <div><button type="button" aria-label="Switch mode, current mode: Codex">Codex</button><button type="button" aria-label="View activity"></button><button type="button" aria-label="Search"></button></div>
    <div data-appearance="plain" class="nav-list mb-2" id="capsule-list">
      <div class="min-w-0 flex-1" id="capsule-wrap"><button type="button" id="capsule"><span aria-hidden="true"></span><span>New chat</span></button></div>
    </div>
  </div>
  <div data-app-action-sidebar-scroll>
    <div class="group/nav-section-title"><span>Recents</span><button type="button" aria-label="New chat" id="recents-plus"></button></div>
    <a href="/c/11111111-1111-4111-8111-111111111111" id="titled-new">New chat</a>
    <div data-app-action-sidebar-project-row><button type="button" aria-label="Start new chat in Void++" id="project-plus"></button></div>
  </div>
</nav>
<div data-app-navigation-rail>
  <button type="button" id="rail-home">Home</button>
  <a href="/" id="rail-plus">+</a>
</div>
`;

function display(id: string) {
    return getComputedStyle(document.getElementById(id)!).display;
}

afterEach(() => {
    setPluginEnabled(NoSidebarNewChat, false);
    writeSetting("NoSidebarNewChat", "enabled");
    writeSetting("NoSidebarNewChat", "hideSidebarNewChat", true);
    document.body.replaceChildren();
    document.head.replaceChildren();
});

describe("NoSidebarNewChat", () => {
    test("is included in the ChatGPT app plugin list", () => {
        expect(appPlugins).toContain(NoSidebarNewChat);
    });

    test("hides the sidebar header New chat capsule and its wrappers", async () => {
        document.body.innerHTML = HEADER;
        startPhase(StartAt.Init);
        await Promise.resolve();
        expect(document.getElementById("capsule")?.hasAttribute("data-bloom-new-chat")).toBe(true);
        expect(display("capsule")).toBe("none");
        expect(display("capsule-wrap")).toBe("none");
        expect(display("capsule-list")).toBe("none");
    });

    test("leaves Recents plus, rail, project plus, and a conversation titled New chat", async () => {
        document.body.innerHTML = HEADER;
        startPhase(StartAt.Init);
        await Promise.resolve();
        expect(document.getElementById("recents-plus")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(document.getElementById("rail-home")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(document.getElementById("rail-plus")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(document.getElementById("project-plus")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(document.getElementById("titled-new")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(display("recents-plus")).not.toBe("none");
        expect(display("rail-plus")).not.toBe("none");
        expect(display("project-plus")).not.toBe("none");
        expect(display("titled-new")).not.toBe("none");
    });

    test("hides a 新聊天 capsule and an old-shell New chat link", async () => {
        document.body.innerHTML = `
<nav role="navigation" aria-label="Home"><div id="zh-wrap"><button type="button" id="zh-capsule">新聊天</button></div></nav>
<div id="stage-slideover-sidebar"><nav><a href="/" id="old-link">New chat</a></nav></div>
`;
        startPhase(StartAt.Init);
        await Promise.resolve();
        expect(display("zh-capsule")).toBe("none");
        expect(display("zh-wrap")).toBe("none");
        expect(display("old-link")).toBe("none");
    });

    test("the setting shows the capsule again", async () => {
        document.body.innerHTML = HEADER;
        startPhase(StartAt.Init);
        await Promise.resolve();
        expect(display("capsule")).toBe("none");
        writeSetting("NoSidebarNewChat", "hideSidebarNewChat", false);
        expect(display("capsule")).not.toBe("none");
        expect(display("capsule-list")).not.toBe("none");
    });

    test("disabling the plugin unmarks the capsule", async () => {
        document.body.innerHTML = HEADER;
        startPhase(StartAt.Init);
        await Promise.resolve();
        expect(document.getElementById("capsule")?.hasAttribute("data-bloom-new-chat")).toBe(true);
        setPluginEnabled(NoSidebarNewChat, false);
        expect(document.getElementById("capsule")?.hasAttribute("data-bloom-new-chat")).toBe(false);
        expect(display("capsule")).not.toBe("none");
    });
});
