/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, beforeAll, describe, expect, test } from "bun:test";

import { registerPlugins } from "../sites/chatgpt/api/PluginManager";
import { writeSetting } from "../sites/chatgpt/api/Settings";
import webPlugins from "../sites/chatgpt/plugins";
import SidebarIdentityOpacity, { markIdentityRows } from "../sites/chatgpt/plugins/sidebarIdentityOpacity";
import SidebarOpacity, { SIDEBAR_PANEL, SIDEBAR_PANEL_PARTS } from "../sites/chatgpt/plugins/sidebarOpacity";
import appPlugins from "../sites/chatgpt-app/plugins";
import { LIVE_SHELL, mount, NEW_SHELL, OFFICIAL_RAIL_SHELL, OFFICIAL_WORK_SHELL, OLD_SHELL } from "./fixtures";

const panelCss = () => (typeof SidebarOpacity.styles === "function" ? SidebarOpacity.styles() : SidebarOpacity.styles ?? "");
const identityCss = () => (typeof SidebarIdentityOpacity.styles === "function" ? SidebarIdentityOpacity.styles() : SidebarIdentityOpacity.styles ?? "");


function apply(css: string, id = "test-fade") {
    document.getElementById(id)?.remove();
    if (!css) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    document.head.append(style);
}

function identitySelectors(css: string) {
    return [...css.matchAll(/([^{]+){[^}]*}/g)].map(m => m[1].replaceAll(":not(:hover)", "").trim()).filter(Boolean);
}

function identityMatches() {
    const seen = new Set<Element>();
    const out: Element[] = [];
    for (const sel of identitySelectors(identityCss())) {
        for (const el of document.querySelectorAll(sel)) {
            if (seen.has(el)) continue;
            seen.add(el);
            out.push(el);
        }
    }
    return out;
}

function panelMatches() {
    const seen = new Set<Element>();
    const out: Element[] = [];
    for (const part of SIDEBAR_PANEL_PARTS) {
        for (const el of document.querySelectorAll(part)) {
            if (seen.has(el)) continue;
            seen.add(el);
            out.push(el);
        }
    }
    return out;
}

function describeEl(el: Element) {
    return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${el.className ? "." + String(el.className).split(/\s+/)[0] : ""}`;
}

function unfaded(id: string) {
    const value = opacityOf(id);
    return value === "" || value === "1";
}

function opacityOf(id: string) {
    return getComputedStyle(document.getElementById(id)!).opacity;
}

function effectiveOpacity(el: Element | null) {
    let n: Element | null = el;
    let value = 1;
    while (n) {
        const raw = getComputedStyle(n).opacity;
        const num = raw === "" ? 1 : Number(raw);
        if (Number.isFinite(num)) value *= num;
        n = n.parentElement;
    }
    return Math.round(value * 1000) / 1000;
}

function fadedIds(id: string) {
    const out: string[] = [];
    let n: Element | null = document.getElementById(id);
    while (n) {
        if (getComputedStyle(n).opacity === "0.5") out.push(n.id || n.tagName.toLowerCase());
        n = n.parentElement;
    }
    return out;
}

beforeAll(() => {
    registerPlugins([SidebarOpacity, SidebarIdentityOpacity]);
});

afterEach(() => {
    writeSetting("SidebarOpacity", "opacity");
    writeSetting("SidebarIdentityOpacity", "opacity");
    writeSetting("SidebarIdentityOpacity", "fadeAvatar");
    document.body.replaceChildren();
    document.head.replaceChildren();
});

describe("SidebarOpacity", () => {
    test("is on the web and ChatGPT app plugin lists", () => {
        expect(webPlugins).toContain(SidebarOpacity);
        expect(appPlugins).toContain(SidebarOpacity);
        expect(SidebarOpacity.enabledByDefault).toBe(true);
    });

    test("emits no fade rule at 100%", () => {
        writeSetting("SidebarOpacity", "opacity", 100);
        expect(panelCss()).toBe("");
    });

    test("fades the official rail shell panel once and skips the thread and composer", () => {
        mount(OFFICIAL_RAIL_SHELL);
        writeSetting("SidebarOpacity", "opacity", 50);
        const css = panelCss();
        expect(css).toContain(":not(:hover)");
        expect(css).toContain("0.5");
        apply(css);
        const hits = panelMatches();
        expect(hits.map(describeEl)).toEqual(["div#app-shell-sidebar"]);
        expect(hits).not.toContain(document.querySelector("aside.app-shell-left-panel"));
        expect(hits.map(el => el.id)).not.toContain("icon-rail");
        expect(hits.map(el => el.id)).not.toContain("chat-scroll");
        expect(hits.map(el => el.id)).not.toContain("sidebar-inner");
        expect(hits.map(el => el.id)).not.toContain("inset-panel");
        const offLimits = ["thread-main", "composer", "thread-title"].map(id => document.getElementById(id)!);
        expect(hits.some(el => offLimits.some(node => el === node || node.contains(el) || el.contains(node) && el !== document.getElementById("app-shell-sidebar")))).toBe(false);
        expect(opacityOf("app-shell-sidebar")).toBe("0.5");
        expect(unfaded("thread-main")).toBe(true);
        expect(unfaded("composer")).toBe(true);
        expect(unfaded("thread-title")).toBe(true);
        expect(document.getElementById("icon-rail")!.closest("#app-shell-sidebar")).not.toBeNull();
        expect(document.getElementById("chat-scroll")!.closest("#app-shell-sidebar")).not.toBeNull();
    });

    test("fades the expanded Work sidebar once when there is no icon rail", () => {
        mount(OFFICIAL_WORK_SHELL);
        writeSetting("SidebarOpacity", "opacity", 50);
        const css = panelCss();
        apply(css);
        const hits = panelMatches();
        expect(hits.map(describeEl)).toEqual(["div#app-shell-sidebar"]);
        expect(hits).not.toContain(document.querySelector("aside.app-shell-left-panel"));
        expect(opacityOf("app-shell-sidebar")).toBe("0.5");
        expect(unfaded("thread-main")).toBe(true);
        expect(unfaded("composer")).toBe(true);
        expect(document.getElementById("chat-scroll")!.closest("#app-shell-sidebar")).not.toBeNull();
    });

    test("fades the chatgpt.com sidebar and a sibling rail without touching main", () => {
        mount(NEW_SHELL);
        writeSetting("SidebarOpacity", "opacity", 40);
        const css = panelCss();
        apply(css);
        const hits = panelMatches();
        expect(hits.length).toBeGreaterThan(0);
        expect(hits.every(el => !el.closest("main"))).toBe(true);
        expect(hits.some(el => el.matches("[data-app-navigation-rail]"))).toBe(true);
        expect(hits.some(el => el.querySelector("[data-app-action-sidebar-scroll]"))).toBe(true);
        const nested = hits.filter(el => hits.some(other => other !== el && other.contains(el)));
        expect(nested).toEqual([]);
        expect(["", "1"]).toContain(getComputedStyle(document.querySelector("main")!).opacity);
    });

    test("fades the old slideover sidebar once", () => {
        mount(OLD_SHELL);
        writeSetting("SidebarOpacity", "opacity", 50);
        const css = panelCss();
        apply(css);
        expect(panelMatches().map(el => el.id)).toEqual(["stage-slideover-sidebar"]);
        expect(getComputedStyle(document.querySelector("main")!).opacity === "1" || getComputedStyle(document.querySelector("main")!).opacity === "").toBe(true);
    });
});

describe("SidebarIdentityOpacity", () => {
    test("does not fade the official-shell list, rail, or full-height :has(profile) wrappers", () => {
        mount(OFFICIAL_RAIL_SHELL);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        const css = identityCss();
        expect(css).toContain(":not(:hover)");
        markIdentityRows();
        apply(css, "test-identity");
        const hits = identityMatches();
        const banned = new Set([
            "app-shell-sidebar",
            "inset-panel",
            "sidebar-outer",
            "sidebar-inner",
            "icon-rail",
            "chat-scroll",
            "chat-history",
            "thread-main",
            "composer",
        ]);
        expect(hits.map(el => el.id).filter(id => banned.has(id))).toEqual([]);
        expect(hits.some(el => el.closest("aside.app-shell-left-panel") === el)).toBe(false);
        expect(hits.some(el => el.id === "account-slot" || el.id === "profile-btn" || el.closest("#account-slot"))).toBe(true);
        expect(hits.filter(el => el.closest("#account-slot") || el.id === "account-slot").length).toBe(1);
        expect(opacityOf("account-slot")).toBe("0.5");
        expect(unfaded("account-col")).toBe(true);
        expect(unfaded("profile-btn")).toBe(true);
        expect(fadedIds("profile-btn")).toEqual(["account-slot"]);
        expect(effectiveOpacity(document.getElementById("profile-btn"))).toBe(0.5);
        expect(unfaded("icon-rail")).toBe(true);
        expect(unfaded("chat-scroll")).toBe(true);
        expect(unfaded("app-shell-sidebar")).toBe(true);
        expect(unfaded("thread-main")).toBe(true);
    });

    test("does not fade an official Update available button stacked in the rail account slot", () => {
        mount(`<div id="root">
  <nav data-app-navigation-rail aria-label="App navigation" id="icon-rail">
    <div class="relative shrink-0 w-9" id="account-slot">
      <button type="button" aria-label="Update available" id="update-btn">U</button>
      <div class="flex min-w-0 flex-1 justify-center" id="account-btn-wrap">
        <button type="button" aria-label="Open profile menu" aria-haspopup="menu" id="profile-btn">P</button>
      </div>
    </div>
  </nav>
</div>`);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        markIdentityRows();
        apply(identityCss(), "test-identity");
        const slot = document.getElementById("account-slot");
        const wrap = document.getElementById("account-btn-wrap");
        const update = document.getElementById("update-btn");
        const profile = document.getElementById("profile-btn");
        expect(slot?.getAttribute("data-bloom-identity-row")).toBeNull();
        expect(wrap?.getAttribute("data-bloom-identity-row")).toBe("slot");
        expect(opacityOf("account-slot")).not.toBe("0.5");
        expect(unfaded("account-slot")).toBe(true);
        expect(unfaded("update-btn")).toBe(true);
        expect(effectiveOpacity(update)).toBe(1);
        expect(opacityOf("account-btn-wrap")).toBe("0.5");
        expect(effectiveOpacity(profile)).toBe(0.5);
        update!.setAttribute("aria-label", "有可用更新");
        markIdentityRows();
        expect(slot?.getAttribute("data-bloom-identity-row")).toBeNull();
        expect(wrap?.getAttribute("data-bloom-identity-row")).toBe("slot");
    });

    test("keeps the Work expanded list unfaded and only dims the account footer", () => {
        mount(OFFICIAL_WORK_SHELL);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        markIdentityRows();
        apply(identityCss(), "test-identity");
        const hits = identityMatches();
        expect(hits.map(el => el.id)).not.toContain("app-shell-sidebar");
        expect(hits.map(el => el.id)).not.toContain("chat-scroll");
        expect(hits.some(el => el.id === "account-slot" || el.id === "profile-btn" || el.closest("#account-slot"))).toBe(true);
        expect(unfaded("chat-scroll")).toBe(true);
        expect(unfaded("app-shell-sidebar")).toBe(true);
    });

    test("still targets the live-shell account chip, not the conversation list", () => {
        mount(LIVE_SHELL);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        markIdentityRows();
        apply(identityCss(), "test-identity");
        const hits = identityMatches();
        expect(hits.every(el => !el.matches("[data-app-action-sidebar-scroll]") && !el.querySelector("[data-app-action-sidebar-scroll]"))).toBe(true);
        expect(hits.every(el => !el.matches("[data-app-navigation-rail]"))).toBe(true);
    });
});

describe("SidebarOpacity with SidebarIdentityOpacity", () => {
    test("at 50% the panel is faded once and the account slot is an extra fade on top of it", () => {
        mount(OFFICIAL_RAIL_SHELL);
        writeSetting("SidebarOpacity", "opacity", 50);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        apply(panelCss(), "test-fade");
        markIdentityRows();
        apply(identityCss(), "test-identity");
        expect(panelMatches().map(el => el.id)).toEqual(["app-shell-sidebar"]);
        expect(opacityOf("app-shell-sidebar")).toBe("0.5");
        expect(unfaded("chat-scroll")).toBe(true);
        expect(unfaded("icon-rail")).toBe(true);
        const identityHits = identityMatches();
        expect(identityHits.every(el => el.closest("#app-shell-sidebar") && el !== document.getElementById("app-shell-sidebar"))).toBe(true);
        expect(identityHits.some(el => getComputedStyle(el).opacity === "0.5")).toBe(true);
        expect(unfaded("thread-main")).toBe(true);
        // Official live shell: flex-col gap-2 wraps the button inside the w-9 slot.
        // Identity must fade that chip once (the slot), not the column and the button.
        expect(opacityOf("account-slot")).toBe("0.5");
        expect(unfaded("account-col")).toBe(true);
        expect(unfaded("account-btn-wrap")).toBe(true);
        expect(unfaded("profile-btn")).toBe(true);
        expect(fadedIds("profile-btn")).toEqual(["account-slot", "app-shell-sidebar"]);
        expect(effectiveOpacity(document.getElementById("profile-btn"))).toBe(0.25);
        expect(effectiveOpacity(document.getElementById("icon-rail"))).toBe(0.5);
        expect(effectiveOpacity(document.getElementById("chat-scroll"))).toBe(0.5);
        expect(effectiveOpacity(document.getElementById("thread-main"))).toBe(1);
    });

    test("still fades the official rail chip once when fadeAvatar is on", () => {
        mount(OFFICIAL_RAIL_SHELL);
        writeSetting("SidebarOpacity", "opacity", 50);
        writeSetting("SidebarIdentityOpacity", "opacity", 50);
        writeSetting("SidebarIdentityOpacity", "fadeAvatar", true);
        apply(panelCss(), "test-fade");
        markIdentityRows();
        apply(identityCss(), "test-identity");
        expect(opacityOf("account-slot")).toBe("0.5");
        expect(unfaded("account-col")).toBe(true);
        expect(unfaded("profile-btn")).toBe(true);
        expect(fadedIds("profile-btn")).toEqual(["account-slot", "app-shell-sidebar"]);
        expect(effectiveOpacity(document.getElementById("profile-btn"))).toBe(0.25);
    });
});

describe("SIDEBAR_PANEL", () => {
    test("is a reusable selector string", () => {
        expect(SIDEBAR_PANEL).toContain("#app-shell-sidebar");
        expect(SIDEBAR_PANEL).toContain("aside.app-shell-left-panel");
    });
});
