/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "#api/Settings";
import { icon } from "#components/icons";
import { TIP, TIP_SIDE } from "#components/tooltip";
import { isHydrated } from "#host/ready";
import { currentConversationId, isTemporaryChat } from "#host/route";
import { Sel } from "#host/selectors";
import { listTurns, type Turn, turnSummary } from "#host/thread";
import { classNameFactory, hideRule } from "#utils/css";
import { h, hostMutations, watchBody } from "#utils/dom";
import { type HoverIntent, hoverIntent } from "#utils/hoverFlyout";
import { isRecord, normalizeText, truncate } from "#utils/misc";
import definePlugin, { OptionType } from "#utils/types";

import styles from "./styles.css.js";

const cl = classNameFactory("bloom-star-chats");
const MAX = 80;
const SNIPPET = 60;
const FLASH_MS = 1200;
const HOVER_OPEN_MS = 120;

interface StarredMessage {
    conversationId: string;
    messageId: string;
    role: "user" | "assistant";
    snippet: string;
    starredAt: number;
}

const settings = definePluginSettings({
    replaceReadAloud: {
        type: OptionType.BOOLEAN,
        description: "Put the star where the reply's Read aloud button is, and hide that button.",
        default: true,
    },
    messages: { type: OptionType.CUSTOM, default: [] as StarredMessage[] },
});

const READ_HIDE = `:is(${Sel.turnActions}) ${Sel.readAloud}`;

let unwatch: (() => void) | undefined;
let painting = false;
let listOpen = false;
let hoverOpen = false;
let hoverTimer = 0;
let panel: HTMLElement | null = null;
let panelKey = "";
let toggleBtn: HTMLButtonElement | null = null;
let outside: (() => void) | undefined;
let intent: HoverIntent | undefined;

function messages(): StarredMessage[] {
    const value: unknown = settings.store.messages;
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is StarredMessage =>
        isRecord(item)
        && typeof item.conversationId === "string"
        && typeof item.messageId === "string"
        && (item.role === "user" || item.role === "assistant")
        && typeof item.snippet === "string"
        && typeof item.starredAt === "number");
}

const bareConversationId = (value: string) => value.replace(/^local:/, "").split(":").at(-1) ?? value;

function sameConversation(a: string, b: string) {
    if (a === b) return true;
    return a.endsWith(b) || b.endsWith(a.replace(/^local:/, "")) || bareConversationId(a) === bareConversationId(b);
}

function mine(): StarredMessage[] {
    const id = currentConversationId();
    if (!id) return [];
    return messages().filter(item => sameConversation(item.conversationId, id));
}

function hasStar(conversationId: string, messageId: string) {
    return messages().some(item => sameConversation(item.conversationId, conversationId) && item.messageId === messageId);
}

function toggleStar(item: Omit<StarredMessage, "starredAt">) {
    const current = messages();
    const on = current.some(star => sameConversation(star.conversationId, item.conversationId) && star.messageId === item.messageId);
    settings.store.messages = on
        ? current.filter(star => !(sameConversation(star.conversationId, item.conversationId) && star.messageId === item.messageId))
        : [{ ...item, starredAt: Date.now() }, ...current].slice(0, MAX);
}

function messageIdOf(turn: Turn) {
    return turn.messageIds[0]
        || turn.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/, "")
        || turn.el.getAttribute("data-turn-key")?.replace(/^history-content:/, "")
        || "";
}

function snippetOf(turn: Turn) {
    return truncate(turnSummary(turn) || normalizeText(turn.el.textContent ?? ""), SNIPPET);
}

function turnFor(bar: HTMLElement) {
    const host = bar.closest<HTMLElement>(Sel.turn);
    if (!host) return null;
    const turns = listTurns().filter(turn => host.contains(turn.el));
    return turns.find(turn => turn.el.contains(bar) || turn.el === host)
        ?? turns.findLast(turn => turn.el.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING)
        ?? null;
}

function actionBars() {
    const bars = [...document.querySelectorAll<HTMLElement>(Sel.turnActions)].filter(bar =>
        !bar.closest(`[data-bloom], [role="dialog"], [inert], pre, ${Sel.sidebars}`));
    return bars.filter(bar => !bars.some(other => other !== bar && other.contains(bar)));
}

function placeStar(button: HTMLButtonElement, bar: HTMLElement) {
    const read = settings.store.replaceReadAloud ? bar.querySelector<HTMLElement>(Sel.readAloud) : null;
    if (read && !read.closest("[data-bloom]")) {
        if (button.nextElementSibling !== read) read.before(button);
        return;
    }
    const host = actionCluster(bar);
    if (button.parentElement !== host || host.lastElementChild !== button) host.append(button);
}

function actionCluster(bar: HTMLElement) {
    const buttons = [...bar.querySelectorAll<HTMLElement>("button")].filter(button =>
        button.dataset.bloom !== "message-star" && !button.closest("[data-bloom]"));
    if (!buttons.length) return bar;
    const inner = [...bar.children].find((child): child is HTMLElement =>
        child instanceof HTMLElement
        && child !== buttons[0]
        && buttons.every(button => child.contains(button)));
    return inner ?? bar;
}

function headerMoreButtons() {
    const seen = new Set<HTMLButtonElement>();
    const buttons: HTMLButtonElement[] = [];
    const consider = (button: Element | null) => {
        if (!(button instanceof HTMLButtonElement) || seen.has(button)) return;
        seen.add(button);
        buttons.push(button);
    };
    for (const button of document.querySelectorAll(Sel.headerMore)) consider(button);
    // The kebab's accessible name has drifted (More → Chat actions) while the tooltip still says More.
    for (const tip of document.querySelectorAll("[role='tooltip']")) {
        const label = normalizeText(tip.textContent ?? "");
        if (label !== "More" && label !== "更多") continue;
        const host = tip.parentElement;
        consider(host?.querySelector("button[aria-haspopup='menu']") ?? tip.previousElementSibling);
    }
    return buttons;
}

function headerKebab() {
    const buttons = headerMoreButtons().filter(button => {
        if (button.dataset.bloom === "message-star" || button.closest("[data-bloom], [role='dialog'], [inert]")) return false;
        if (button.closest(Sel.sidebars)) return false;
        const box = button.getBoundingClientRect();
        if (box.width === 0 && box.height === 0) {
            return !!button.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]");
        }
        return box.top >= 0 && box.top < 96 && box.left > window.innerWidth * 0.5;
    });
    return buttons.toSorted((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left || ((a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : -1))[0] ?? null;
}

function starIconButton(label: string, className: string, onClick: (event: MouseEvent) => void, side?: string) {
    return h("button", {
        class: className,
        attrs: { "type": "button", "aria-label": label, [TIP]: label, ...(side ? { [TIP_SIDE]: side } : {}) },
        on: {
            pointerdown: event => event.stopPropagation(),
            mousedown: event => event.stopPropagation(),
            click: event => {
                event.preventDefault();
                event.stopPropagation();
                onClick(event);
            },
        },
    }, icon("star"));
}

function setPressed(button: HTMLButtonElement, pressed: boolean) {
    const label = pressed ? "Unstar" : "Star";
    button.setAttribute("aria-pressed", String(pressed));
    button.setAttribute("aria-label", label);
    button.setAttribute(TIP, label);
}

function listVisible() {
    return listOpen || hoverOpen;
}

function clearHover() {
    if (hoverTimer) window.clearTimeout(hoverTimer);
    hoverTimer = 0;
}

function closeList() {
    listOpen = false;
    hoverOpen = false;
    clearHover();
    intent?.enter();
    panel?.remove();
    panel = null;
    panelKey = "";
    toggleBtn?.classList.remove(cl("-open"));
    toggleBtn?.setAttribute("aria-expanded", "false");
}

function overChrome(node: EventTarget | null) {
    return node instanceof Node && !!(toggleBtn?.contains(node) || panel?.contains(node));
}

function flash(el: HTMLElement) {
    el.classList.add(cl("-flash"));
    window.setTimeout(() => el.classList.remove(cl("-flash")), FLASH_MS);
}

function jumpTo(messageId: string) {
    const turn = listTurns().find(item => messageIdOf(item) === messageId);
    const el = turn?.el.closest<HTMLElement>(Sel.turn) ?? turn?.el;
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    flash(el);
}

function paintActions() {
    const id = currentConversationId();
    const kept = new Set<HTMLButtonElement>();
    const existing = [...document.querySelectorAll<HTMLButtonElement>('[data-bloom="message-star"][data-place="action"]')];
    if (!id || isTemporaryChat()) {
        for (const button of existing) button.remove();
        return;
    }
    for (const bar of actionBars()) {
        if (!isHydrated(bar)) continue;
        const turn = turnFor(bar);
        const messageId = turn ? messageIdOf(turn) : "";
        if (!turn || !messageId) continue;
        let button = bar.querySelector<HTMLButtonElement>('[data-place="action"]');
        if (!button || button.dataset.id !== messageId) {
            button?.remove();
            button = starIconButton("Star", cl("-star"), () => {
                const cid = currentConversationId();
                const live = listTurns().find(item => messageIdOf(item) === messageId);
                if (!cid || !live) return;
                toggleStar({ conversationId: cid, messageId, role: live.role, snippet: snippetOf(live) });
            }, "top");
            button.dataset.bloom = "message-star";
            button.dataset.place = "action";
            button.dataset.id = messageId;
        }
        setPressed(button, hasStar(id, messageId));
        placeStar(button, bar);
        kept.add(button);
    }
    for (const button of existing) if (!kept.has(button)) button.remove();
}

function placePanel() {
    if (!panel || !toggleBtn) return;
    const anchor = toggleBtn.getBoundingClientRect();
    const width = panel.offsetWidth || 288;
    const height = panel.offsetHeight || 120;
    let top = anchor.bottom + 6;
    if (top + height > window.innerHeight - 8) top = Math.max(8, anchor.top - height - 6);
    const left = Math.max(8, Math.min(anchor.right - width, window.innerWidth - width - 8));
    panel.dataset.place = top >= anchor.bottom ? "below" : "above";
    panel.style.left = `${Math.round(left)}px`;
    panel.style.top = `${Math.round(top)}px`;
}

function paintPanel() {
    if (!listVisible() || !toggleBtn) {
        panel?.remove();
        panel = null;
        panelKey = "";
        toggleBtn?.classList.remove(cl("-open"));
        toggleBtn?.setAttribute("aria-expanded", "false");
        return;
    }
    const items = mine();
    const key = items.map(item => `${item.messageId}\t${item.snippet}`).join("\n");
    if (!panel || panelKey !== key) {
        panel?.remove();
        const rows = items.map(item => h("div", { class: cl("-row") },
            h("button", {
                class: cl("-jump"),
                attrs: { "type": "button" },
                on: {
                    click: event => {
                        event.preventDefault();
                        event.stopPropagation();
                        closeList();
                        jumpTo(item.messageId);
                    },
                },
            }, h("span", { class: cl("-role"), text: item.role === "user" ? "You" : "ChatGPT" }), h("span", { class: cl("-snip"), text: item.snippet || "Message" })),
            starIconButton("Unstar", cl("-unstar"), () => toggleStar(item)),
        ));
        panel = h("div", {
            class: `bloom-root ${cl("-panel")}`,
            attrs: { "data-bloom": "star-list" },
            on: {
                pointerenter: () => {
                    clearHover();
                    intent?.enter();
                    hoverOpen = true;
                },
                pointerleave: event => {
                    if (overChrome(event.relatedTarget) || listOpen) return;
                    intent?.leave(event);
                },
            },
        },
        h("div", { class: cl("-bridge"), attrs: { "aria-hidden": "true" } }),
        h("div", { class: cl("-head"), text: "Starred" }),
        h("div", { class: cl("-body") }, ...(rows.length ? rows : [h("div", { class: cl("-empty"), text: "No starred messages in this chat" })])));
        document.body.append(panel);
        panelKey = key;
    }
    placePanel();
    toggleBtn.classList.add(cl("-open"));
    toggleBtn.setAttribute("aria-expanded", "true");
}

function paintHeader() {
    for (const stray of document.querySelectorAll('[data-bloom="starred"]')) stray.remove();
    const host = headerKebab();
    const parent = host?.parentElement ?? null;
    const id = currentConversationId();
    if (!host || !parent || parent.closest(Sel.sidebars) || !id || isTemporaryChat() || !isHydrated(parent)) {
        toggleBtn?.remove();
        toggleBtn = null;
        closeList();
        return;
    }
    if (!toggleBtn) {
        toggleBtn = h("button", {
            class: cl("-toggle"),
            attrs: {
                "type": "button",
                "data-bloom": "message-star",
                "data-place": "header",
                "aria-label": "Starred messages",
                "aria-expanded": "false",
                [TIP]: "Starred messages",
                [TIP_SIDE]: "bottom",
            },
            on: {
                pointerdown: event => event.stopPropagation(),
                pointerenter: () => {
                    clearHover();
                    intent?.enter();
                    hoverTimer = window.setTimeout(() => {
                        hoverOpen = true;
                        render();
                    }, HOVER_OPEN_MS);
                },
                pointerleave: event => {
                    if (overChrome(event.relatedTarget)) return;
                    clearHover();
                    if (!listVisible()) return;
                    intent?.leave(event);
                },
                click: event => {
                    event.preventDefault();
                    event.stopPropagation();
                    listOpen = !listOpen;
                    hoverOpen = listOpen;
                    clearHover();
                    if (!listOpen) closeList();
                    render();
                },
            },
        }, icon("star"));
    }
    if (toggleBtn.parentElement !== parent || toggleBtn.nextElementSibling !== host) host.before(toggleBtn);
    const box = host.getBoundingClientRect();
    if (box.width > 0) {
        toggleBtn.style.width = `${box.width}px`;
        toggleBtn.style.height = `${box.height}px`;
    }
    toggleBtn.classList.toggle(cl("-here"), mine().length > 0);
    paintPanel();
}

function paintMarks() {
    const ids = new Set(mine().map(item => item.messageId));
    for (const tick of document.querySelectorAll<HTMLElement>('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row')) {
        tick.classList.toggle(cl("-mark"), !!tick.dataset.messageId && ids.has(tick.dataset.messageId));
    }
}

function render() {
    if (painting) return;
    painting = true;
    try {
        for (const node of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]')) node.remove();
        paintActions();
        paintHeader();
        paintMarks();
    } finally {
        painting = false;
    }
}

function clear() {
    closeList();
    toggleBtn?.remove();
    toggleBtn = null;
    for (const node of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]')) node.remove();
    for (const tick of document.querySelectorAll(`.${cl("-mark")}`)) tick.classList.remove(cl("-mark"));
}

export default definePlugin({
    name: "StarChats",
    description: "Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "star",
    enabledByDefault: true,
    settings,
    styles: () => `${styles}${settings.store.replaceReadAloud ? hideRule([READ_HIDE]) : ""}`,
    onSettingsChange(key) {
        if (key === "messages" || key === "replaceReadAloud") render();
    },
    start() {
        for (const node of document.querySelectorAll('[data-bloom="star-list"]')) node.remove();
        intent = hoverIntent({
            over: overChrome,
            trigger: () => toggleBtn,
            panel: () => panel,
            setHeld(held) {
                if (held) {
                    hoverOpen = true;
                    render();
                    return;
                }
                if (listOpen) return;
                hoverOpen = false;
                render();
            },
        });
        unwatch = watchBody(mutations => hostMutations(mutations) && render());
        const onPointerDown = (event: PointerEvent) => {
            if (overChrome(event.target)) return;
            if (!listVisible()) return;
            closeList();
        };
        document.addEventListener("pointerdown", onPointerDown, true);
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape" || !listVisible()) return;
            event.preventDefault();
            closeList();
        };
        document.addEventListener("keydown", onKeyDown, true);
        outside = () => {
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("keydown", onKeyDown, true);
        };
        render();
    },
    stop() {
        unwatch?.();
        unwatch = undefined;
        outside?.();
        outside = undefined;
        clearHover();
        intent?.dispose();
        intent = undefined;
        clear();
    },
});
