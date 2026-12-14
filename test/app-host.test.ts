/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { destroyPlugins, isPluginStarted, pluginIssue, registerPlugins, runPlugin, setPluginEnabled, watchDisabledPlugins } from "../sites/chatgpt/api/PluginManager";
import { writeSetting } from "../sites/chatgpt/api/Settings";
import { caretLine, composerInput, readDraft, writeDraft } from "../sites/chatgpt/app-host/composer";
import { conversationTitle } from "../sites/chatgpt/app-host/conversation";
import { syncLandmarks } from "../sites/chatgpt/app-host/landmarks";
import { conversationData, HARVEST_GRACE_MS, HARVEST_SETTLE_MS } from "../sites/chatgpt/app-host/network";
import { ingest, parseNotification, protocol } from "../sites/chatgpt/app-host/protocol";
import { currentConversationId, isHomePath } from "../sites/chatgpt/app-host/route";
import { profileChips, sidebarMounts } from "../sites/chatgpt/app-host/sidebar";
import { listTurns, turnSummary } from "../sites/chatgpt/app-host/thread";
import BetterQuotes from "../sites/chatgpt/plugins/betterQuotes";
import { bindApi } from "../sites/chatgpt/runtime";
import type { Plugin } from "../sites/chatgpt/utils/types";
import { CODEX_BOTH, mount, WORK_SHELL } from "./fixtures";

const THREAD = "local:11111111-1111-4111-8111-111111111111";

const APP_SHELL = `
<div data-app-navigation-rail>
  <button aria-label="Open profile menu" aria-haspopup="menu">P</button>
</div>
<div data-app-action-sidebar-scroll>
  <button data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${THREAD}" data-app-action-sidebar-thread-selected="true" data-app-action-sidebar-thread-title="Everest">Everest</button>
</div>
<div data-chatgpt-composer data-composer-input>
  <div contenteditable="true" class="ProseMirror"><p>hello</p></div>
  <button aria-label="Send">Send</button>
</div>`;

function show(el: HTMLElement) {
    Object.defineProperty(el, "getClientRects", {
        configurable: true,
        value: () => ({ length: 1, 0: { width: 10, height: 10 }, item: () => ({ width: 10, height: 10 }) }),
    });
}

function placeCaret(block: HTMLElement) {
    const range = document.createRange();
    range.setStart(block.firstChild ?? block, 0);
    range.collapse(true);
    const selection = getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
}

describe("app protocol", () => {
    test("reads turn notifications and nested envelopes", () => {
        expect(parseNotification({ method: "turn/started", params: { threadId: THREAD } })?.method).toBe("turn/started");
        expect(parseNotification({ notification: { method: "turn/completed", params: { turn: { status: "completed" } } } })?.params?.turn?.status).toBe("completed");
        expect(parseNotification({ type: "connect-app-host" })).toBeNull();
        const seen: string[] = [];
        const off = protocol.on("note", note => seen.push(note.method));
        ingest({ method: "turn/interrupt", params: { threadId: THREAD } });
        off();
        expect(seen).toContain("turn/interrupt");
    });
});

describe("app route", () => {
    afterEach(() => {
        document.body.replaceChildren();
        currentConversationId();
    });

    test("reads the selected sidebar thread id", () => {
        mount(APP_SHELL);
        expect(currentConversationId()).toBe(THREAD);
        expect(isHomePath()).toBe(false);
    });

    test("reads the selected sidebar thread id when the row has no layout box", () => {
        mount(APP_SHELL);
        const row = document.querySelector<HTMLElement>("[data-app-action-sidebar-thread-row]");
        Object.defineProperty(row, "getClientRects", { value: () => ({ length: 0 }) });
        expect(currentConversationId()).toBe(THREAD);
    });

    test("keeps the conversation id from the composer when the sidebar is collapsed", () => {
        const bare = THREAD.replace(/^local:/, "");
        mount(`<div data-app-navigation-rail></div>
<div data-chatgpt-composer data-composer-input>
  <div data-above-composer-conversation-id="${bare}"></div>
  <div contenteditable="true" class="ProseMirror"><p>hello</p></div>
</div>`);
        expect(currentConversationId()).toBe(bare);
        expect(isHomePath()).toBe(false);
    });

    test("keeps the sidebar id after the selected row unmounts if the composer still names that chat", () => {
        const bare = THREAD.replace(/^local:/, "");
        mount(APP_SHELL);
        document.querySelector("[data-chatgpt-composer]")?.setAttribute("data-above-composer-conversation-id", bare);
        expect(currentConversationId()).toBe(THREAD);
        document.querySelector("[data-app-action-sidebar-scroll]")?.remove();
        expect(currentConversationId()).toBe(THREAD);
        expect(isHomePath()).toBe(false);
    });

    test("prefers the selected sidebar thread when both sources are present", () => {
        mount(APP_SHELL);
        document.querySelector("[data-chatgpt-composer]")?.setAttribute("data-above-composer-conversation-id", "other-id");
        expect(currentConversationId()).toBe(THREAD);
    });

    test("clears the conversation id on the home composer", () => {
        mount(`<div data-app-navigation-rail></div>
<div data-chatgpt-composer data-composer-input>
  <div contenteditable="true" class="ProseMirror"><p></p></div>
</div>`);
        expect(currentConversationId()).toBeNull();
        expect(isHomePath()).toBe(true);
    });

    test("ignores a stale composer id when sidebar rows exist but none is selected", () => {
        const bare = THREAD.replace(/^local:/, "");
        mount(`<div data-app-navigation-rail></div>
<div data-app-action-sidebar-scroll>
  <button data-app-action-sidebar-thread-row data-app-action-sidebar-thread-id="${THREAD}" data-app-action-sidebar-thread-selected="false" data-app-action-sidebar-thread-title="Everest">Everest</button>
</div>
<main><h1>What should we work on in Void++?</h1></main>
<div data-chatgpt-composer data-composer-input>
  <div data-above-composer-conversation-id="${bare}"></div>
  <div contenteditable="true" class="ProseMirror"><p></p></div>
</div>`);
        expect(currentConversationId()).toBeNull();
        expect(isHomePath()).toBe(true);
    });

    test("after official Home, a leftover composer id does not block switching back to that chat", () => {
        const bare = THREAD.replace(/^local:/, "");
        mount(APP_SHELL);
        document.querySelector("[data-chatgpt-composer]")?.setAttribute("data-above-composer-conversation-id", bare);
        expect(currentConversationId()).toBe(THREAD);
        document.querySelector("[data-app-action-sidebar-thread-row]")?.setAttribute("data-app-action-sidebar-thread-selected", "false");
        expect(currentConversationId()).toBeNull();
        expect(isHomePath()).toBe(true);
    });

    test("uses the page title for a local: alias when the sidebar is collapsed", () => {
        const bare = THREAD.replace(/^local:/, "");
        document.title = "Everest | ChatGPT";
        mount(`<div data-app-navigation-rail></div>
<div data-chatgpt-composer data-composer-input>
  <div data-above-composer-conversation-id="${bare}"></div>
  <div contenteditable="true" class="ProseMirror"><p>hello</p></div>
</div>`);
        expect(currentConversationId()).toBe(bare);
        expect(conversationTitle(THREAD)).toBe("Everest");
        expect(conversationTitle(bare)).toBe("Everest");
    });
});

describe("app composer", () => {
    test("reads and writes a ProseMirror draft", () => {
        mount(APP_SHELL);
        const input = document.querySelector<HTMLElement>(".ProseMirror");
        expect(input).toBeTruthy();
        show(input!);
        expect(composerInput()).toBe(input);
        expect(readDraft()).toBe("hello");
        expect(writeDraft("next")).toBe(true);
    });

    test("writeDraft does not assign textContent", () => {
        mount(APP_SHELL);
        const input = document.querySelector<HTMLElement>(".ProseMirror")!;
        show(input);
        let assigned = false;
        Object.defineProperty(input, "textContent", {
            configurable: true,
            get() {
                return Object.getOwnPropertyDescriptor(Node.prototype, "textContent")?.get?.call(this) ?? "";
            },
            set() {
                assigned = true;
            },
        });
        writeDraft("next");
        expect(assigned).toBe(false);
    });

    test("caretLine is only first or last on the edge ProseMirror block", () => {
        mount("<div data-composer-input><div contenteditable=\"true\" class=\"ProseMirror\"><p>one</p><p>two</p></div></div>");
        const input = document.querySelector<HTMLElement>(".ProseMirror")!;
        show(input);
        const [first, last] = [...input.querySelectorAll("p")];
        placeCaret(last);
        expect(caretLine(input)).toEqual({ first: false, last: true });
        placeCaret(first);
        expect(caretLine(input)).toEqual({ first: true, last: false });
    });
});

describe("app sidebar", () => {
    test("overlays the settings entry on the rail, outside the profile slot", () => {
        mount("<div data-app-navigation-rail><div class=\"relative shrink-0 w-9\"><div class=\"flex min-w-0 flex-1 justify-center\"><button aria-label=\"Open profile menu\" aria-haspopup=\"menu\">P</button></div></div></div>");
        for (const rail of document.querySelectorAll<HTMLElement>("[data-app-navigation-rail]")) show(rail);
        const mounts = sidebarMounts();
        expect(mounts).toHaveLength(1);
        expect(mounts[0].kind).toBe("rail");
        const rail = document.querySelector<HTMLElement>("[data-app-navigation-rail]");
        const slot = document.querySelector(".relative.shrink-0");
        const wrap = document.querySelector(".flex.min-w-0");
        const profile = document.querySelector('[aria-label="Open profile menu"]');
        const node = document.createElement("div");
        node.setAttribute("data-bloom", "entry");
        mounts[0].insert(node);
        expect(node.parentElement).toBe(rail);
        expect(node.nextElementSibling).toBe(slot);
        expect(slot?.contains(node)).toBe(false);
        expect(wrap?.contains(node)).toBe(false);
        expect(profile?.parentElement === wrap).toBe(true);
        expect(wrap?.childElementCount).toBe(1);
    });

    test("sits the rail entry above an official Update available button in the account stack", () => {
        mount(`<div data-app-navigation-rail>
  <div class="relative shrink-0 w-9" id="account-slot">
    <button aria-label="Update available" id="update-btn" class="size-9">U</button>
    <div class="flex min-w-0 flex-1 justify-center">
      <button aria-label="Open profile menu" aria-haspopup="menu">P</button>
    </div>
  </div>
</div>`);
        for (const rail of document.querySelectorAll<HTMLElement>("[data-app-navigation-rail]")) show(rail);
        const slot = document.querySelector<HTMLElement>("#account-slot");
        const update = document.querySelector<HTMLElement>("#update-btn");
        const node = document.createElement("div");
        node.setAttribute("data-bloom", "entry");
        Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 88 });
        sidebarMounts()[0].insert(node);
        expect(node.parentElement).toBe(document.querySelector("[data-app-navigation-rail]"));
        expect(node.nextElementSibling).toBe(slot);
        expect(slot?.contains(node)).toBe(false);
        expect(node.style.bottom).toBe("88px");
        Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 36 });
        sidebarMounts()[0].insert(node);
        expect(node.style.bottom).toBe("36px");
        update!.setAttribute("aria-label", "有可用更新");
        Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 80 });
        sidebarMounts()[0].insert(node);
        expect(node.style.bottom).toBe("80px");
        Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 0 });
        sidebarMounts()[0].insert(node);
        expect(node.style.bottom).toBe("");
    });

    test("moves the rail entry when the official account stack resizes", () => {
        mount(`<div data-app-navigation-rail>
  <div class="relative shrink-0 w-9" id="account-slot">
    <button aria-label="Open profile menu" aria-haspopup="menu">P</button>
  </div>
</div>`);
        for (const rail of document.querySelectorAll<HTMLElement>("[data-app-navigation-rail]")) show(rail);
        const slot = document.querySelector<HTMLElement>("#account-slot");
        const node = document.createElement("div");
        node.setAttribute("data-bloom", "entry");
        const fire: Array<() => void> = [];
        const prev = globalThis.ResizeObserver;
        globalThis.ResizeObserver = class {
            constructor(cb: ResizeObserverCallback) {
                fire.push(() => cb([] as unknown as ResizeObserverEntry[], this));
            }
            observe() {}
            unobserve() {}
            disconnect() {}
        } as typeof ResizeObserver;
        try {
            Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 40 });
            sidebarMounts()[0].insert(node);
            expect(node.style.bottom).toBe("40px");
            Object.defineProperty(slot!, "offsetHeight", { configurable: true, get: () => 88 });
            expect(fire.length).toBeGreaterThan(0);
            fire[0]();
            expect(node.style.bottom).toBe("88px");
        } finally {
            globalThis.ResizeObserver = prev;
        }
    });

    test("mounts an expanded entry above the profile on the conversation sidebar when the rail is absent", () => {
        mount(WORK_SHELL);
        const sidebar = document.querySelector<HTMLElement>("#app-shell-sidebar");
        const profile = document.querySelector<HTMLElement>('[aria-label="Open profile menu"]');
        expect(sidebar).toBeInstanceOf(HTMLElement);
        expect(profile).toBeInstanceOf(HTMLElement);
        show(sidebar!);
        show(profile!);
        const mounts = sidebarMounts();
        expect(mounts).toHaveLength(1);
        expect(mounts[0].kind).toBe("expanded");
        const footer = document.querySelector(".profile-footer");
        const node = document.createElement("div");
        node.setAttribute("data-bloom", "entry");
        mounts[0].insert(node);
        expect(node.parentElement).toBe(sidebar);
        expect(node.nextElementSibling).toBe(footer);
        expect(footer?.contains(node)).toBe(false);
        expect(profileChips()).toEqual([profile!]);
    });

    test("keeps only the rail mount when the conversation sidebar is also present", () => {
        mount(CODEX_BOTH);
        for (const rail of document.querySelectorAll<HTMLElement>("[data-app-navigation-rail]")) show(rail);
        const sidebar = document.querySelector<HTMLElement>("#app-shell-sidebar");
        const profile = document.querySelector<HTMLElement>('[aria-label="Open profile menu"]');
        expect(sidebar).toBeInstanceOf(HTMLElement);
        expect(profile).toBeInstanceOf(HTMLElement);
        show(sidebar!);
        show(profile!);
        const mounts = sidebarMounts();
        expect(mounts).toHaveLength(1);
        expect(mounts[0].kind).toBe("rail");
        const rail = document.querySelector<HTMLElement>("[data-app-navigation-rail]");
        const slot = document.querySelector(".relative.shrink-0");
        const node = document.createElement("div");
        mounts[0].insert(node);
        expect(node.parentElement).toBe(rail);
        expect(node.nextElementSibling).toBe(slot);
        expect(profileChips()).toEqual([profile!]);
    });

    test("does not invent a mount when the conversation sidebar is collapsed and the rail is absent", () => {
        mount(WORK_SHELL);
        const hide = (el: HTMLElement) => {
            Object.defineProperty(el, "getClientRects", {
                configurable: true,
                value: () => ({ length: 0, item: () => null }),
            });
        };
        for (const el of document.querySelectorAll<HTMLElement>("#app-shell-sidebar, aside.app-shell-left-panel, [aria-label='Open profile menu']")) hide(el);
        expect(sidebarMounts()).toHaveLength(0);
        expect(profileChips()).toHaveLength(0);
    });
});

describe("app thread", () => {
    test("has no harvested conversation data and lists DOM turns", () => {
        expect(conversationData("local:1")).toBeNull();
        mount(`${APP_SHELL}<div data-app-action-timeline-scroll><div data-turn-key="u" data-turn="user"><p>hi</p></div></div>`);
        expect(listTurns().some(turn => turn.role === "user")).toBe(true);
    });

    test("splits a turn-key into the user bubble and every assistant reply", () => {
        mount(`${APP_SHELL}<div data-app-action-timeline-scroll>
            <div data-turn-key="history-content:turn:t1">
                <div class="group/user-message"><div class="whitespace-pre-wrap">First question</div></div>
                <div data-response-annotation-target="msg_a1"><div data-markdown-text-style="assistant-message">First reply</div></div>
            </div>
            <div data-turn-key="history-content:turn:t2">
                <div class="group/user-message"><div class="whitespace-pre-wrap">Second question</div></div>
                <div data-response-annotation-target="msg_a2"><div data-markdown-text-style="assistant-message">Second reply</div></div>
            </div>
        </div>`);
        const turns = listTurns();
        expect(turns.map(turn => turn.role)).toEqual(["user", "assistant", "user", "assistant"]);
        expect(turns.map(turn => turn.messageIds[0])).toEqual(["turn:t1", "msg_a1", "turn:t2", "msg_a2"]);
    });

    test("gives each user bubble under a shared turn-key a distinct message id", () => {
        mount(`${APP_SHELL}<div data-app-action-timeline-scroll>
            <div data-turn-key="history-content:turn:t1">
                <div class="group/user-message"><div class="whitespace-pre-wrap">First question</div></div>
                <div class="group/user-message"><div class="whitespace-pre-wrap">Follow-up</div></div>
                <div class="group/user-message"><div class="whitespace-pre-wrap">Another follow-up</div></div>
                <div data-response-annotation-target="msg_a1"><div data-markdown-text-style="assistant-message">Reply</div></div>
            </div>
        </div>`);
        const turns = listTurns();
        expect(turns.map(turn => turn.role)).toEqual(["user", "user", "user", "assistant"]);
        expect(turns.map(turn => turn.messageIds[0])).toEqual(["turn:t1", "turn:t1#1", "turn:t1#2", "msg_a1"]);
    });

    test("reads history-message-id, content-search-unit-key, and conversation-role on a shared virtualized turn", () => {
        mount(`${APP_SHELL}<div data-app-action-timeline-scroll>
            <div data-turn-key="history-content:turn:t1" data-virtualized-turn>
                <div class="group/user-message" data-conversation-role="user" data-history-message-id="msg_u1" data-content-search-unit-key="t1:msg_u1">
                    <div>当前进度?</div>
                </div>
                <div data-conversation-role="assistant" data-history-message-id="msg_a1" data-content-search-unit-key="t1:msg_a1" data-response-annotation-target="msg_a1">
                    <p data-markdown-han-text="true" data-markdown-text-style="assistant-message">先看开关。</p>
                </div>
                <div data-conversation-role="assistant" data-history-message-id="msg_a2" data-content-search-unit-key="t1:msg_a2" data-response-annotation-target="msg_a2">
                    <p data-markdown-han-text="true" data-markdown-text-style="assistant-message">开关还是关的。</p>
                </div>
            </div>
        </div>`);
        const turns = listTurns();
        expect(turns.map(turn => turn.role)).toEqual(["user", "assistant", "assistant"]);
        expect(turns.map(turn => turn.messageIds[0])).toEqual(["msg_u1", "msg_a1", "msg_a2"]);
    });

    test("infers roles from inner bubbles when official units have no role attribute", () => {
        mount(`${APP_SHELL}<div data-app-action-timeline-scroll>
            <div data-turn-key="history-content:turn:t1" data-virtualized-turn>
                <div data-history-message-id="msg_u1" data-content-search-unit-key="t1:msg_u1">
                    <div class="group/user-message" data-user-message-bubble="true">当前进度?</div>
                </div>
                <div data-history-message-id="msg_a1" data-content-search-unit-key="t1:msg_a1">
                    <div data-response-annotation-target="msg_a1">
                        <p data-markdown-han-text="true" data-markdown-text-style="assistant-message">先看开关。</p>
                    </div>
                </div>
                <div data-history-message-id="msg_a2" data-content-search-unit-key="t1:msg_a2">
                    <div data-response-annotation-target="msg_a2">
                        <p data-markdown-han-text="true" data-markdown-text-style="assistant-message">开关还是关的。</p>
                    </div>
                </div>
            </div>
        </div>`);
        const turns = listTurns();
        expect(turns.map(turn => turn.role)).toEqual(["user", "assistant", "assistant"]);
        expect(turns.map(turn => turn.messageIds[0])).toEqual(["msg_u1", "msg_a1", "msg_a2"]);
        expect(turnSummary(turns[0]!)).toBe("当前进度?");
        expect(turnSummary(turns[1]!)).toBe("先看开关。");
        expect(turnSummary(turns[2]!)).toBe("开关还是关的。");
    });
});

describe("app conversation harvest", () => {
    test("builds a chain from item notifications without fetching conversations", () => {
        const id = "local:aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
        ingest({
            method: "item/completed",
            params: { threadId: id, item: { id: "u1", type: "user_message", text: "How tall is Everest?" } },
        });
        ingest({
            method: "item/completed",
            params: { threadId: id, item: { id: "a1", type: "agent_message", text: "About 8,849 metres." } },
        });
        const chain = conversationData(id)?.chain ?? [];
        expect(chain.map(item => [item.role, item.text])).toEqual([
            ["user", "How tall is Everest?"],
            ["assistant", "About 8,849 metres."],
        ]);
    });

    test("harvests only the visible conversation pane", () => {
        const pane = (turnId: string, label: string) => {
            const el = document.createElement("div");
            el.setAttribute("data-app-action-timeline-scroll", "");
            Object.assign(el, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId, getLabel: () => label }] } } });
            return el;
        };
        const hidden = pane("x1", "Old chat prompt");
        const shown = pane("y1", "Current chat prompt");
        show(shown);
        Object.defineProperty(hidden, "getClientRects", { value: () => ({ length: 0 }) });
        document.body.replaceChildren(hidden, shown);
        const id = "local:bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["Current chat prompt"]);
    });

    test("skips a visible pane that still shows another chat", () => {
        const el = document.createElement("div");
        el.setAttribute("data-app-action-timeline-scroll", "");
        el.innerHTML = '<div data-response-annotation-conversation="cccccccc-cccc-4ccc-8ccc-cccccccccccc"></div>';
        Object.assign(el, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId: "c1", getLabel: () => "Previous chat prompt" }] } } });
        show(el);
        document.body.replaceChildren(el);
        expect(conversationData("local:dddddddd-dddd-4ddd-8ddd-dddddddddddd")?.chain ?? []).toEqual([]);
        expect(conversationData("local:cccccccc-cccc-4ccc-8ccc-cccccccccccc")?.chain.map(item => item.text)).toEqual(["Previous chat prompt"]);
    });

    test("uses the longest fiber list on first harvest, not the visible window", () => {
        const bare = "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee";
        const id = `local:${bare}`;
        const pane = document.createElement("div");
        pane.setAttribute("data-app-action-timeline-scroll", "");
        pane.innerHTML = `<div data-turn-key="history-content:turn:y2" data-response-annotation-conversation="${bare}"></div>`;
        show(pane);
        const windowed = [{ turnId: "y1", getLabel: () => "Late one" }, { turnId: "y2", getLabel: () => "Late two" }];
        const full = [{ turnId: "y0", getLabel: () => "Early" }, ...windowed];
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: full }, child: { memoizedProps: { entries: windowed } } } });
        document.body.replaceChildren(pane);
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["Early", "Late one", "Late two"]);
    });

    test("prefers a long items list over a short entries window", () => {
        const bare = "abababab-abab-4aba-8aba-abababababab";
        const id = `local:${bare}`;
        const pane = document.createElement("div");
        pane.setAttribute("data-app-action-timeline-scroll", "");
        pane.innerHTML = `<div data-turn-key="history-content:turn:y2" data-response-annotation-conversation="${bare}"></div>`;
        show(pane);
        const windowed = [{ turnId: "y1", historyEntityKey: "turn:y1", getLabel: () => "Late one" }, { turnId: "y2", historyEntityKey: "turn:y2", getLabel: () => "Late two" }];
        const items = [
            { turnKey: "y0", getLabel: () => "Early", getPreview: () => "Early reply" },
            { turnKey: "y1", getLabel: () => "Late one", getPreview: () => "Late one reply" },
            { turnKey: "y2", getLabel: () => "Late two", getPreview: () => "Late two reply" },
        ];
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: windowed, items } } });
        document.body.replaceChildren(pane);
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual([
            "Early", "Early reply", "Late one", "Late one reply", "Late two", "Late two reply",
        ]);
    });

    test("grows the first harvest until it settles, then ignores later offscreen fiber", async () => {
        const bare = "ffffffff-ffff-4fff-8fff-ffffffffffff";
        const id = `local:${bare}`;
        const pane = document.createElement("div");
        pane.setAttribute("data-app-action-timeline-scroll", "");
        pane.innerHTML = `<div data-turn-key="history-content:turn:y2" data-response-annotation-conversation="${bare}"></div>`;
        show(pane);
        const windowed = [{ turnId: "y1", getLabel: () => "First seen" }, { turnId: "y2", getLabel: () => "Still visible" }];
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: windowed } } });
        document.body.replaceChildren(pane);
        const started = Date.now();
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["First seen", "Still visible"]);
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId: "y0", getLabel: () => "Earlier hidden" }, ...windowed] } } });
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["First seen", "Still visible", "Earlier hidden"]);
        await new Promise(resolve => setTimeout(resolve, Math.max(0, HARVEST_GRACE_MS + HARVEST_SETTLE_MS + 50 - (Date.now() - started))));
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId: "yz", getLabel: () => "Later leftover" }, { turnId: "y0", getLabel: () => "Earlier hidden" }, ...windowed] } } });
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["First seen", "Still visible", "Earlier hidden"]);
        pane.innerHTML = `<div data-turn-key="history-content:turn:yv" data-response-annotation-conversation="${bare}"></div><div data-turn-key="history-content:turn:y2"></div>`;
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId: "yv", getLabel: () => "Now visible" }, ...windowed] } } });
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["First seen", "Still visible", "Earlier hidden", "Now visible"]);
    }, 15_000);

    test("keeps taking labels that load after the first short window", async () => {
        const bare = "12121212-1212-4121-8121-121212121212";
        const id = `local:${bare}`;
        const pane = document.createElement("div");
        pane.setAttribute("data-app-action-timeline-scroll", "");
        pane.innerHTML = `<div data-turn-key="history-content:turn:y1" data-response-annotation-conversation="${bare}"></div>`;
        show(pane);
        const labels = { early: "", reply: "" };
        const items = [
            { turnKey: "y0", getLabel: () => labels.early, getPreview: () => labels.reply },
            { turnKey: "y1", getLabel: () => "Late one", getPreview: () => "Late one reply" },
        ];
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { items } } });
        document.body.replaceChildren(pane);
        const started = Date.now();
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual(["Late one", "Late one reply"]);
        await new Promise(resolve => setTimeout(resolve, HARVEST_SETTLE_MS + 50));
        labels.early = "Early";
        labels.reply = "Early reply";
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual([
            "Late one", "Late one reply", "Early", "Early reply",
        ]);
        await new Promise(resolve => setTimeout(resolve, Math.max(0, HARVEST_GRACE_MS + HARVEST_SETTLE_MS + 50 - (Date.now() - started))));
        items.unshift({ turnKey: "yz", getLabel: () => "Later leftover", getPreview: () => "Later leftover reply" });
        expect(conversationData(id)?.chain.map(item => item.text)).toEqual([
            "Late one", "Late one reply", "Early", "Early reply",
        ]);
    }, 15_000);
});

describe("app turn times", () => {
    test("reads each message's sent time from the app's hover time", () => {
        const bare = "abababab-abab-4bab-8bab-abababababab";
        const pane = document.createElement("div");
        pane.setAttribute("data-app-action-timeline-scroll", "");
        pane.innerHTML = `<div data-turn-key="history-content:turn:t1" data-response-annotation-conversation="${bare}"><div class="group/user-message"><p>Asked at 9:30</p><div><span>Oct 19, 3:56 AM</span></div></div><div data-response-annotation-target="msg_r1"></div><div data-assistant-message-sent-time="true"><span>Oct 19, 3:58 AM</span></div></div>`;
        show(pane);
        Object.assign(pane, { "__reactFiber$test": { memoizedProps: { entries: [{ turnId: "t1", getLabel: () => "Asked" }] } } });
        const [asked, replied] = pane.querySelectorAll("span");
        Object.assign(asked as Element, { "__reactFiber$test": { memoizedProps: {}, return: { memoizedProps: { sentAtMs: 1000 } } } });
        Object.assign(replied as Element, { "__reactFiber$test": { memoizedProps: {}, return: { memoizedProps: { sentAtMs: 2000 } } } });
        document.body.replaceChildren(pane);
        const times = conversationData(`local:${bare}`)?.times;
        expect(times?.get("turn:t1")).toBe(1000);
        expect(times?.get("msg_r1")).toBe(2000);
    });
});

describe("app landmarks", () => {
    afterEach(() => {
        destroyPlugins();
        bindApi({ plugins: {} });
        document.body.replaceChildren();
    });

    test("flags a missing turn only inside a conversation", () => {
        registerPlugins([BetterQuotes]);
        mount(APP_SHELL.replace(' data-app-action-sidebar-thread-selected="true"', ""));
        syncLandmarks();
        expect(pluginIssue("BetterQuotes")).toBeUndefined();
        mount(APP_SHELL);
        syncLandmarks();
        expect(pluginIssue("BetterQuotes")?.length).toBe(1);
    });

    test("resumes a Userscript++-started plugin after a landmark halt even if startPhase never ran", () => {
        const uspp = { started: true };
        bindApi({ plugins: { BetterQuotes: uspp } });
        let running = 0;
        const plugin = {
            ...BetterQuotes,
            start() { running += 1; },
            stop() { running = 0; },
        };
        registerPlugins([plugin]);
        running = 1;
        mount(APP_SHELL);
        syncLandmarks();
        expect(uspp.started).toBe(false);
        expect(isPluginStarted("BetterQuotes")).toBe(false);
        expect(running).toBe(0);
        expect(pluginIssue("BetterQuotes")?.length).toBeGreaterThan(0);

        mount(`${APP_SHELL}<div data-app-action-timeline-scroll><div data-turn-key="t1" data-turn="user"><p>hi</p></div></div>`);
        for (const el of document.querySelectorAll<HTMLElement>("[data-app-action-timeline-scroll], [data-turn-key]")) {
            Object.defineProperty(el, "getClientRects", {
                configurable: true,
                value: () => ({ length: 1, 0: { width: 10, height: 10 }, item: () => ({ width: 10, height: 10 }) }),
            });
        }
        syncLandmarks();
        expect(uspp.started).toBe(true);
        expect(isPluginStarted("BetterQuotes")).toBe(true);
        expect(running).toBe(1);
        expect(pluginIssue("BetterQuotes")).toBeUndefined();
    });

    test("keeps RecentTopics running when the conversation sidebar is collapsed", () => {
        let running = 0;
        const plugin: Plugin = {
            ...BetterQuotes,
            name: "RecentTopics",
            start() { running += 1; },
            stop() { running = 0; },
        };
        registerPlugins([plugin]);
        mount(APP_SHELL);
        for (const el of document.querySelectorAll<HTMLElement>("[data-app-navigation-rail], [data-app-action-sidebar-scroll]")) show(el);
        runPlugin(plugin);
        expect(isPluginStarted("RecentTopics")).toBe(true);
        expect(running).toBe(1);
        document.querySelector("[data-app-action-sidebar-scroll]")?.remove();
        syncLandmarks();
        expect(isPluginStarted("RecentTopics")).toBe(true);
        expect(running).toBe(1);
        expect(pluginIssue("RecentTopics")).toBeUndefined();
        document.querySelector("[data-app-navigation-rail]")?.remove();
        syncLandmarks();
        expect(isPluginStarted("RecentTopics")).toBe(false);
        expect(running).toBe(0);
    });
});


describe("Userscript++ plugin lifecycle leftovers", () => {
    afterEach(() => {
        destroyPlugins();
        bindApi({ plugins: {} });
        document.body.replaceChildren();
    });

    test("enables a plugin when startPhase never ran", () => {
        let running = 0;
        const plugin = {
            ...BetterQuotes,
            name: "TempEnable",
            enabledByDefault: false,
            start() { running = 1; },
            stop() { running = 0; },
        };
        registerPlugins([plugin]);
        setPluginEnabled(plugin, true);
        expect(isPluginStarted("TempEnable")).toBe(true);
        expect(running).toBe(1);
    });

    test("applies settings changes when only the Userscript++ started flag is set", () => {
        const uspp = { started: true };
        bindApi({ plugins: { TempStyle: uspp } });
        let seen = "";
        const plugin = {
            ...BetterQuotes,
            name: "TempStyle",
            start() {},
            stop() {},
            onSettingsChange(key: string) { seen = key; },
        };
        registerPlugins([plugin]);
        writeSetting("TempStyle", "width", 80);
        expect(seen).toBe("width");
    });

    test("sweep stops a Userscript++-started plugin that is already disabled", () => {
        const uspp = { started: true };
        bindApi({
            plugins: { TempSweep: uspp },
            isPluginEnabled: () => false,
        });
        let running = 1;
        const plugin = {
            ...BetterQuotes,
            name: "TempSweep",
            enabledByDefault: false,
            start() { running = 1; },
            stop() { running = 0; },
        };
        registerPlugins([plugin]);
        watchDisabledPlugins();
        expect(running).toBe(0);
        expect(uspp.started).toBe(false);
        expect(isPluginStarted("TempSweep")).toBe(false);
    });
});
