/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { sameConversationId } from "../sites/chatgpt/app-host/route";
import { conversationLinks, openConversation, openHome } from "../sites/chatgpt/app-host/sidebar";
import * as web from "../sites/chatgpt/web-host/sidebar";
import { mount } from "./fixtures";

const LOCAL = "local:11111111-1111-4111-8111-111111111111";
const BARE = "11111111-1111-4111-8111-111111111111";
const CLIENT = "local:client-new-thread:11111111-1111-4111-8111-111111111111";
const OTHER = "local:22222222-2222-4222-8222-222222222222";

function trapAssign() {
    const assigned: string[] = [];
    const original = location.assign.bind(location);
    Object.defineProperty(location, "assign", {
        configurable: true,
        writable: true,
        value: (url: string) => {
            assigned.push(String(url));
        },
    });
    return {
        assigned,
        restore() {
            Object.defineProperty(location, "assign", { configurable: true, writable: true, value: original });
        },
    };
}

function clicksOf(id = "row") {
    const el = document.getElementById(id);
    const clicks: string[] = [];
    el?.addEventListener("click", () => clicks.push(id));
    return clicks;
}

let restoreAssign: (() => void) | undefined;

afterEach(() => {
    restoreAssign?.();
    restoreAssign = undefined;
    document.body.replaceChildren();
});

describe("sameConversationId", () => {
    test("treats local:, bare, and client-new-thread ids as the same chat", () => {
        expect(sameConversationId(LOCAL, BARE)).toBe(true);
        expect(sameConversationId(BARE, LOCAL)).toBe(true);
        expect(sameConversationId(LOCAL, CLIENT)).toBe(true);
        expect(sameConversationId(BARE, OTHER)).toBe(false);
    });
});

describe("app openConversation", () => {
    test("clicks a local: sidebar row when asked for the bare id", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<div data-app-action-sidebar-scroll>
  <button id="row" data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${LOCAL}" data-app-action-sidebar-thread-title="Everest">Everest</button>
</div>`);
        const clicks = clicksOf();
        expect(conversationLinks(BARE)).toHaveLength(1);
        expect(openConversation(BARE)).toBe(true);
        expect(clicks).toEqual(["row"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("does not hard-navigate when the official app has no matching row", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        const { href } = location;
        mount(`<div data-app-action-sidebar-scroll>
  <button data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${OTHER}" data-app-action-sidebar-thread-title="Other">Other</button>
</div>`);
        expect(openConversation(BARE)).toBe(false);
        expect(assign.assigned).toEqual([]);
        expect(location.href).toBe(href);
        assign.restore();
    });

    test("opens the sidebar and clicks the row once it appears", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<button type="button" id="show" aria-label="Show sidebar">Show</button>
<div id="scroll" data-app-action-sidebar-scroll></div>`);
        document.getElementById("show")!.addEventListener("click", () => {
            document.getElementById("scroll")!.insertAdjacentHTML("beforeend",
                `<button id="row" data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${LOCAL}">Everest</button>`);
        });
        const clicks: string[] = [];
        document.addEventListener("click", event => {
            const id = (event.target as HTMLElement | null)?.id;
            if (id) clicks.push(id);
        }, true);
        expect(openConversation(CLIENT)).toBe(true);
        expect(clicks).toEqual(["show", "row"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("clicks an official pointer-events-none row the same way a title click does", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<div data-app-action-sidebar-scroll>
  <div id="row" data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${LOCAL}" data-app-action-sidebar-thread-title="Everest" style="pointer-events:none">
    <span id="title" data-app-action-sidebar-thread-title style="pointer-events:auto">Everest</span>
  </div>
</div>`);
        const clicks: string[] = [];
        document.getElementById("row")!.addEventListener("click", () => clicks.push("row"));
        expect(openConversation(BARE)).toBe(true);
        expect(clicks).toEqual(["row"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("openHome clicks an official New chat control and never assigns", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<div data-app-navigation-rail>
  <button type="button" id="home" data-sidebar-destination="builtin:home">Home</button>
  <button type="button" id="project" aria-label="Start new chat in Void++"></button>
</div>`);
        const clicks: string[] = [];
        document.getElementById("home")!.addEventListener("click", () => clicks.push("home"));
        document.getElementById("project")!.addEventListener("click", () => clicks.push("project"));
        expect(openHome()).toBe(true);
        expect(clicks).toEqual(["home"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("openHome does not click a[href='/'] or /index.html and never assigns", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<nav>
  <a id="root-link" href="/">New chat</a>
  <a id="index-link" href="/index.html">Home</a>
  <a id="chat-link" href="/c/${BARE}">Everest</a>
</nav>`);
        const clicks: string[] = [];
        for (const id of ["root-link", "index-link", "chat-link"]) {
            document.getElementById(id)!.addEventListener("click", event => {
                event.preventDefault();
                clicks.push(id);
            });
        }
        expect(openHome()).toBe(false);
        expect(clicks).toEqual([]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("openHome still clicks an official Home button when a hard-nav link is present", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        mount(`<nav>
  <a id="root-link" href="/">New chat</a>
  <button type="button" id="home" data-sidebar-destination="builtin:home">Home</button>
</nav>`);
        const clicks: string[] = [];
        document.getElementById("root-link")!.addEventListener("click", event => {
            event.preventDefault();
            clicks.push("root-link");
        });
        document.getElementById("home")!.addEventListener("click", () => clicks.push("home"));
        expect(openHome()).toBe(true);
        expect(clicks).toEqual(["home"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });
});

describe("web openConversation", () => {
    test("still falls back to location.assign when no sidebar link exists", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        document.body.innerHTML = "<nav></nav>";
        expect(web.openConversation(BARE)).toBe(true);
        expect(assign.assigned).toEqual([`/c/${BARE}`]);
        assign.restore();
    });

    test("clicks a /c/ link even when the requested id has a local: prefix", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        document.body.innerHTML = `<nav><a id="row" href="/c/${BARE}">Everest</a></nav>`;
        const clicks = clicksOf();
        expect(web.conversationLinks(LOCAL)).toHaveLength(1);
        expect(web.openConversation(LOCAL)).toBe(true);
        expect(clicks).toEqual(["row"]);
        expect(assign.assigned).toEqual([]);
        assign.restore();
    });

    test("assign fallback uses the bare id, not a local: prefix", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        document.body.innerHTML = "<nav></nav>";
        expect(web.openConversation(LOCAL)).toBe(true);
        expect(assign.assigned).toEqual([`/c/${BARE}`]);
        assign.restore();
    });

    test("does not hard-navigate when the page is on the app: protocol", () => {
        const assign = trapAssign();
        restoreAssign = assign.restore;
        const descriptor = Object.getOwnPropertyDescriptor(location, "protocol")
            ?? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(location), "protocol");
        Object.defineProperty(location, "protocol", { configurable: true, get: () => "app:" });
        try {
            document.body.innerHTML = "<nav></nav>";
            expect(web.openConversation(BARE)).toBe(false);
            expect(web.openHome()).toBe(false);
            expect(assign.assigned).toEqual([]);
        } finally {
            if (descriptor) Object.defineProperty(location, "protocol", descriptor);
            else delete (location as { protocol?: string; }).protocol;
        }
        assign.restore();
    });
});
