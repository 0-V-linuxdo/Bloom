/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "#api/Settings";
import { icon } from "#components/icons";
import { conversationTitle } from "#host/conversation";
import { conversationData, network } from "#host/network";
import { currentConversationId, isHomePath, isTemporaryChat, onRouteChange, sameConversationId } from "#host/route";
import { openConversation, openHome, projectName } from "#host/sidebar";
import { chainSummary, listTurns, turnSummary } from "#host/thread";
import { classNameFactory } from "#utils/css";
import { h } from "#utils/dom";
import { truncate } from "#utils/misc";
import { mountOverlay } from "#utils/overlay";
import definePlugin, { OptionType } from "#utils/types";

import styles from "./styles.css.js";

const cl = classNameFactory("bloom-recent-");

const HOME = "home";
const MAX_VISITS = 50;
const PREVIEW_CHARS = 140;
const TRIGGER_CODES = new Set(["Backquote"]);
const TRIGGER_KEYS = new Set(["`", "~", "·", "｀", "～"]);

interface Preview {
    user?: string;
    assistant?: string;
}

const settings = definePluginSettings({
    maxRecent: {
        type: OptionType.SELECT,
        description: "How many chats the switcher lists.",
        options: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map(value => ({ label: value, value })),
        default: "5",
    },
    includeHome: { type: OptionType.BOOLEAN, description: "List the New chat page as well.", default: true },
    visits: { type: OptionType.CUSTOM, default: [] as string[] },
    titles: { type: OptionType.CUSTOM, default: {} as Record<string, string> },
    previews: { type: OptionType.CUSTOM, default: {} as Record<string, Preview> },
    projects: { type: OptionType.CUSTOM, default: {} as Record<string, string> },
});

let panel: HTMLElement | null = null;
let items: string[] = [];
let selected = 0;

/** Official UI can detach the switcher node without going through close(). */
function livePanel() {
    if (panel && !panel.isConnected) panel = null;
    return panel;
}
let controller: AbortController | undefined;
let unsubscribers: (() => void)[] = [];

const currentKey = () => isTemporaryChat() ? null : currentConversationId() ?? (isHomePath() ? HOME : null);

function sameKey(a: string, b: string) {
    if (a === b) return true;
    if (a === HOME || b === HOME) return false;
    return sameConversationId(a, b);
}

function compactVisits(visits: string[]) {
    const out: string[] = [];
    for (const key of visits) {
        if (!out.some(existing => sameKey(existing, key))) out.push(key);
    }
    return out.slice(0, MAX_VISITS);
}

function prune<T>(record: Record<string, T>, keep: Set<string>) {
    return Object.fromEntries(Object.entries(record).filter(([id]) => keep.has(id)));
}

function remember(id: string) {
    const title = conversationTitle(id);
    if (title && settings.store.titles[id] !== title) settings.store.titles = { ...settings.store.titles, [id]: title };
    const project = projectName(location.href);
    if (project && id === currentConversationId() && settings.store.projects[id] !== project) settings.store.projects = { ...settings.store.projects, [id]: project };
}

function visit(key: string | null) {
    if (!key) return;
    const visits = [key, ...settings.store.visits.filter(item => !sameKey(item, key))].slice(0, MAX_VISITS);
    const keep = new Set(visits);
    settings.store.visits = visits;
    if (Object.keys(settings.store.previews).some(id => !keep.has(id))) settings.store.previews = prune(settings.store.previews, keep);
    if (Object.keys(settings.store.titles).some(id => !keep.has(id))) settings.store.titles = prune(settings.store.titles, keep);
    if (key !== HOME) remember(key);
}

function dropRecords<T>(record: Record<string, T>, id: string) {
    return Object.fromEntries(Object.entries(record).filter(([key]) => !sameKey(key, id)));
}

function forget(id: string) {
    if (!settings.store.visits.some(key => sameKey(key, id))) return;
    settings.store.visits = settings.store.visits.filter(key => !sameKey(key, id));
    settings.store.titles = dropRecords(settings.store.titles, id);
    settings.store.previews = dropRecords(settings.store.previews, id);
    settings.store.projects = dropRecords(settings.store.projects, id);
}

function visitKey(id: string) {
    return settings.store.visits.find(key => sameKey(key, id)) ?? id;
}

function capturePreview(id: string | null) {
    if (!id || !settings.store.visits.some(key => sameKey(key, id))) return;
    const key = visitKey(id);
    const preview: Preview = {};
    const chain = conversationData(id)?.chain ?? conversationData(key)?.chain ?? [];
    for (const message of chain) preview[message.role] = truncate(chainSummary(message), PREVIEW_CHARS);
    if (sameConversationId(id, currentConversationId())) {
        for (const turn of listTurns()) {
            const summary = turnSummary(turn);
            if (summary) preview[turn.role] = truncate(summary, PREVIEW_CHARS);
        }
    }
    const previous = settings.store.previews[key];
    if (!preview.user && !preview.assistant) return;
    if (previous?.user === preview.user && previous?.assistant === preview.assistant) return;
    settings.store.previews = { ...settings.store.previews, [key]: preview };
}

function candidates() {
    const limit = Number(settings.store.maxRecent);
    return compactVisits(settings.store.visits).filter(key => key !== HOME || settings.store.includeHome).slice(0, limit);
}

function go(key: string) {
    close();
    const current = currentKey();
    if (current && sameKey(key, current)) return;
    if (key === HOME) openHome();
    else openConversation(key);
}

function thumb(key: string) {
    const preview = key === HOME ? null : settings.store.previews[key];
    const lines = preview && (["user", "assistant"] as const).filter(role => preview[role])
        .map(role => h("span", { class: cl("preview"), attrs: { "data-role": role }, text: preview[role] }));
    return h("span", { class: cl("thumb"), attrs: { "aria-hidden": "true" } },
        lines?.length ? h("span", { class: cl("page") }, ...lines) : h("span", { class: cl("fallback") }, icon(key === HOME ? "plus" : "bloom")));
}

function card(key: string, index: number) {
    const title = key === HOME ? "New chat" : settings.store.titles[key] ?? conversationTitle(key) ?? "Untitled chat";
    const project = key === HOME ? null : settings.store.projects[key];
    return h("button", {
        class: cl("item"),
        attrs: { "type": "button", "role": "option", "aria-selected": String(index === selected), "aria-label": project ? `${title}, ${project}` : title },
        on: {
            click: () => go(key),
            pointerenter: () => index !== selected && select(index),
        },
    },
    thumb(key),
    h("span", { class: cl("meta") },
        h("span", { class: `${cl("title")} bloom-truncate`, text: title }),
        project && h("span", { class: cl("project") }, icon("folder"), h("span", { class: "bloom-truncate", text: project }))));
}

function pick() {
    if (livePanel() && items.length) go(items[selected]);
    else close();
}

function select(index: number) {
    if (!items.length) return;
    selected = (index + items.length) % items.length;
    panel?.querySelectorAll(`.${cl("item")}`).forEach((item, i) => item.setAttribute("aria-selected", String(i === selected)));
}

function open() {
    capturePreview(currentConversationId());
    const current = currentKey();
    items = candidates();
    if (current) items = [current, ...items.filter(key => !sameKey(key, current))].slice(0, Number(settings.store.maxRecent));
    selected = items.length > 1 ? 1 : 0;
    const list = items.length
        ? h("div", { class: cl("list"), attrs: { "role": "listbox", "aria-label": "Recent chats" } }, ...items.map(card))
        : h("div", { class: cl("empty"), text: "Open a few chats, then hold Ctrl+` to switch." });
    list.style.setProperty("--bloom-recent-count", String(items.length));
    panel = h("div", { class: `bloom-root ${cl("backdrop")}`, attrs: { "data-bloom": "recent" }, on: { mousedown: event => event.target === event.currentTarget && close() } },
        h("div", { class: cl("panel") }, list));
    mountOverlay(panel);
}

function close() {
    panel?.remove();
    panel = null;
}

const isTrigger = (event: KeyboardEvent) => TRIGGER_CODES.has(event.code) || TRIGGER_KEYS.has(event.key);

function onKeydown(event: KeyboardEvent) {
    if (event.ctrlKey && !event.altKey && !event.metaKey && isTrigger(event)) {
        event.preventDefault();
        event.stopPropagation();
        if (!livePanel()) open();
        else select(selected + (event.shiftKey ? -1 : 1));
        return;
    }
    if (!livePanel()) return;
    const handled: Record<string, () => void> = {
        Escape: close,
        Enter: pick,
        ArrowRight: () => select(selected + 1),
        ArrowDown: () => select(selected + 1),
        ArrowLeft: () => select(selected - 1),
        ArrowUp: () => select(selected - 1),
    };
    const action = handled[event.key];
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    action();
}

function onKeyup(event: KeyboardEvent) {
    // Official ChatGPT.app (Codex) binds Ctrl+` to toggleTerminal and can swallow
    // the keydown (preventDefault, and in some states the Bloom handler never runs)
    // when the conversation sidebar is collapsed. The matching keyup still reaches
    // the page — open the switcher then, once. Do not cycle on keyup.
    if (event.ctrlKey && !event.altKey && !event.metaKey && isTrigger(event)) {
        if (!livePanel()) {
            event.preventDefault();
            event.stopPropagation();
            open();
        }
        return;
    }
    if (livePanel() && event.key === "Control") pick();
}

export default definePlugin({
    name: "RecentTopics",
    description: "Hold Ctrl and press ` to switch between recently opened chats.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "clock",
    enabledByDefault: true,
    settings,
    styles,
    start() {
        controller = new AbortController();
        const { signal } = controller;
        addEventListener("keydown", onKeydown, { capture: true, signal });
        addEventListener("keyup", onKeyup, { capture: true, signal });
        addEventListener("blur", close, { signal });
        document.addEventListener("visibilitychange", () => document.hidden && capturePreview(currentConversationId()), { signal });
        unsubscribers = [
            onRouteChange(({ prevId }) => {
                capturePreview(prevId);
                visit(currentKey());
            }),
            network.on("conversation", ({ id }) => {
                if (settings.store.visits.some(key => sameKey(key, id))) remember(id);
                capturePreview(id);
            }),
            network.on("conversation-missing", ({ id }) => forget(id)),
        ];
        const { visits, titles, previews } = settings.store;
        const stale = new Set(visits.filter(key => key !== HOME && (key.startsWith("local-") || !(titles[key] || previews[key]))));
        const next = compactVisits(visits.filter(key => !stale.has(key)));
        if (next.length !== visits.length || next.some((key, index) => key !== visits[index])) settings.store.visits = next;
        visit(currentKey());
    },
    stop() {
        controller?.abort();
        for (const unsubscribe of unsubscribers) unsubscribe();
        close();
    },
});
