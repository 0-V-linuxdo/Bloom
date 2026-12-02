/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "#utils/Logger";

import { queryAll } from "./query";
import { Sel } from "./selectors";

const logger = new Logger("AppRoute");
const POLL_MS = 500;

export interface RouteChange {
    prevHref: string;
    href: string;
    prevId: string | null;
    id: string | null;
}

type RouteListener = (change: RouteChange) => void;

const listeners = new Set<RouteListener>();
let lastId: string | null = null;
let lastKnownId: string | null = null;
let stopWatching: (() => void) | undefined;

export const conversationIdFromHref = (href: string) => {
    const match = href.match(/(?:local:)?([\w-]{8,})/);
    return match?.[1] ?? null;
};

const bareConversationId = (value: string) => value.replace(/^local:/, "").split(":").at(-1) ?? value;

export function sameConversationId(a: string | null | undefined, b: string | null | undefined) {
    if (!a || !b) return a === b;
    if (a === b) return true;
    return a.endsWith(b) || b.endsWith(a.replace(/^local:/, "")) || bareConversationId(a) === bareConversationId(b);
}

function selectedThreadId() {
    const selected = queryAll<HTMLElement>(Sel.threadRow).find(row => {
        const mark = row.getAttribute("data-app-action-sidebar-thread-selected");
        const active = row.getAttribute("data-app-action-sidebar-thread-active");
        const current = row.getAttribute("aria-current");
        return mark === "true" || active === "true" || current === "page" || current === "true";
    });
    return selected?.getAttribute("data-app-action-sidebar-thread-id") ?? null;
}

function composerThreadId() {
    const raw = document.querySelector(Sel.composerConversation)?.getAttribute("data-above-composer-conversation-id")?.trim();
    return raw || null;
}

export function currentConversationId() {
    const selected = selectedThreadId();
    if (selected) {
        lastKnownId = selected;
        return selected;
    }
    // Official Home / New chat / project new-chat: rows stay in the sidebar, none selected.
    // data-above-composer-conversation-id can still hold the previous chat, which made
    // isHomePath() false and RecentTopics go() skip the switch (2.1.4).
    if (queryAll<HTMLElement>(Sel.threadRow).length > 0) {
        lastKnownId = null;
        return null;
    }
    const composer = composerThreadId();
    const id = lastKnownId && composer && sameConversationId(lastKnownId, composer) ? lastKnownId : composer;
    lastKnownId = id;
    return id;
}

export const isHomePath = () => !currentConversationId();

export const isProjectHome = () => false;

export const isTemporaryChat = () => false;

function check() {
    const id = currentConversationId();
    if (sameConversationId(id, lastId)) return;
    const { href } = location;
    const change: RouteChange = { prevHref: href, href, prevId: lastId, id };
    lastId = id;
    for (const listener of listeners) {
        try {
            listener(change);
        } catch (e) {
            logger.error("Route listener failed", e);
        }
    }
}

function startWatching() {
    const observer = new MutationObserver(check);
    const observe = () => {
        if (!document.body) return;
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-app-action-sidebar-thread-selected", "data-app-action-sidebar-thread-id", "data-above-composer-conversation-id"],
        });
    };
    observe();
    const poll = setInterval(check, POLL_MS);
    return () => {
        observer.disconnect();
        clearInterval(poll);
    };
}

export function checkRoute() {
    check();
}

export function onRouteChange(listener: RouteListener) {
    listeners.add(listener);
    if (!stopWatching) {
        lastId = currentConversationId();
        stopWatching = startWatching();
    }
    return () => {
        listeners.delete(listener);
        if (listeners.size) return;
        stopWatching?.();
        stopWatching = undefined;
    };
}
