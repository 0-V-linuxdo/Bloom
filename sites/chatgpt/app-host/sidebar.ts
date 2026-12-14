/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { isVisible } from "#utils/dom";
import { normalizeText } from "#utils/misc";

import { markIdentity, textLeaves } from "../web-host/sidebar";
import { queryAll, queryVisible } from "./query";
import { sameConversationId } from "./route";
import { Sel } from "./selectors";

export type MountKind = "expanded" | "rail" | "profile";

export interface SidebarMount {
    kind: MountKind;
    anchor: Element;
    insert(node: HTMLElement): void;
}

export { markIdentity, textLeaves };

const rails = () => queryAll<HTMLElement>(Sel.rail).filter(isVisible);

function conversationPanels(): HTMLElement[] {
    const panels = queryAll<HTMLElement>(Sel.conversationSidebar).filter(isVisible);
    const sidebar = panels.find(el => el.id === "app-shell-sidebar");
    if (sidebar) return [sidebar];
    return panels[0] ? [panels[0]] : [];
}

function profileButton(root: HTMLElement) {
    return queryVisible<HTMLElement>(Sel.profile, root)
        ?? [...root.querySelectorAll<HTMLElement>(Sel.menuButton)].findLast(isVisible)
        ?? null;
}

function profileSlot(root: HTMLElement, profile: HTMLElement) {
    const slot = [...root.children].find((el): el is HTMLElement => el instanceof HTMLElement && el !== profile && el.contains(profile));
    return slot ?? profile;
}

function railMounts(): SidebarMount[] {
    return rails().flatMap(rail => {
        const profile = profileButton(rail);
        if (!profile) return [{ kind: "rail" as const, anchor: rail, insert: (node: HTMLElement) => rail.append(node) }];
        const host = profileSlot(rail, profile);
        return [{
            kind: "rail" as const,
            anchor: host,
            insert: (node: HTMLElement) => {
                if (host.parentElement === rail) {
                    if (node.parentElement !== rail || node.nextElementSibling !== host) host.before(node);
                    // Official may stack "Update available" above the avatar in
                    // this slot; a fixed 2.75rem lands on that button. ResizeObserver
                    // keeps the entry above the stack when that button appears or leaves.
                    watchRailStack(node, host);
                    return;
                }
                if (node.parentElement !== rail) rail.append(node);
            },
        }];
    });
}

function conversationMounts(): SidebarMount[] {
    return conversationPanels().flatMap(panel => {
        const profile = profileButton(panel);
        if (!profile) return [];
        const host = profileSlot(panel, profile);
        return [{
            kind: "expanded" as const,
            anchor: host,
            insert: (node: HTMLElement) => {
                if (host.parentElement === panel) {
                    if (node.parentElement !== panel || node.nextElementSibling !== host) host.before(node);
                    return;
                }
                if (node.nextElementSibling !== host || node.parentElement !== host.parentElement) host.before(node);
            },
        }];
    });
}


const railStackObservers = new WeakMap<HTMLElement, ResizeObserver>();

function placeRailEntry(node: HTMLElement, host: HTMLElement) {
    const height = host.offsetHeight;
    // 0 during first paint: keep the CSS 2.75rem avatar-only fallback.
    if (height > 0) node.style.bottom = `${height}px`;
    else node.style.removeProperty("bottom");
}

function watchRailStack(node: HTMLElement, host: HTMLElement) {
    placeRailEntry(node, host);
    if (typeof ResizeObserver === "undefined" || railStackObservers.has(host)) return;
    const observer = new ResizeObserver(() => {
        const entry = host.previousElementSibling;
        if (entry instanceof HTMLElement && entry.matches("[data-bloom=entry]")) placeRailEntry(entry, host);
    });
    railStackObservers.set(host, observer);
    observer.observe(host);
}

export function sidebarMounts(): SidebarMount[] {
    const onRail = railMounts();
    return onRail.length ? onRail : conversationMounts();
}

export const profileChips = () => {
    const onRail = rails().map(profileButton).filter(button => button != null);
    if (onRail.length) return onRail;
    return conversationPanels().map(profileButton).filter(button => button != null);
};

function openedMenu(button: HTMLElement) {
    const id = button.getAttribute("aria-expanded") === "true" && button.getAttribute("aria-controls");
    const menu = id ? document.getElementById(id) : null;
    return menu?.matches('[role="menu"]') ? menu : null;
}

export function accountMenu() {
    return profileChips().map(openedMenu).find(menu => menu != null)
        ?? queryAll<HTMLElement>('[role="menu"]').find(menu => !menu.closest("[data-bloom]") && /log ?out|sign out|退出/i.test(menu.textContent ?? ""))
        ?? null;
}

export const conversationLinks = (id: string) =>
    queryAll<HTMLElement>(Sel.threadRow).filter(row => sameConversationId(row.getAttribute("data-app-action-sidebar-thread-id"), id));

export function sidebarTitle(id: string) {
    const row = conversationLinks(id)[0];
    const title = row?.getAttribute("data-app-action-sidebar-thread-title") ?? normalizeText(row?.textContent ?? "");
    return title || null;
}

const SHOW_SIDEBAR = [
    'button[aria-label="Show sidebar" i]',
    'button[aria-label="Open sidebar" i]',
    'button[aria-label="显示侧栏" i]',
    'button[aria-label="打开侧栏" i]',
    'button[aria-label="顯示側欄" i]',
    'button[aria-label="打開側欄" i]',
].join(", ");

const HOME_SELECTORS = [
    '[data-testid="create-new-chat-button"]',
    '[aria-label="New chat" i]',
    '[aria-label="新聊天"]',
    '[data-sidebar-destination="builtin:home"]',
].join(", ");

const PROJECT_NEW_CHAT = /start new chat in/i;
const NEW_CHAT_LABEL = /^(?:new chat|新聊天)$/i;

let pendingNav: { observer: MutationObserver; timeout: number; } | null = null;

function cancelPendingNav() {
    if (!pendingNav) return;
    pendingNav.observer.disconnect();
    clearTimeout(pendingNav.timeout);
    pendingNav = null;
}

function clickIfPresent(el: HTMLElement | null | undefined) {
    if (!el) return false;
    el.click();
    return true;
}

function revealSidebar() {
    const button = queryAll<HTMLElement>(SHOW_SIDEBAR).find(el => !el.closest("[data-bloom]"));
    return clickIfPresent(button);
}

function isHardNavAnchor(el: Element) {
    if (!(el instanceof HTMLAnchorElement)) return false;
    try {
        const url = new URL(el.href, location.origin);
        if (url.origin !== location.origin) return false;
        return url.pathname === "/" || url.pathname === "/index.html" || url.pathname.startsWith("/c/");
    } catch {
        return false;
    }
}

function officialHomeControls() {
    const seen = new Set<HTMLElement>();
    const out: HTMLElement[] = [];
    const add = (el: HTMLElement | null) => {
        if (!el || seen.has(el) || el.closest("[data-bloom], [data-app-action-sidebar-project-row]")) return;
        // Official app:// pages live at /index.html. Clicking a[href="/"] or /c/{id} is a hard navigation that sticks on the loading shell.
        if (isHardNavAnchor(el)) return;
        const label = `${el.getAttribute("aria-label") ?? ""} ${el.textContent ?? ""}`;
        if (PROJECT_NEW_CHAT.test(label)) return;
        seen.add(el);
        out.push(el);
    };
    for (const el of queryAll<HTMLElement>(HOME_SELECTORS)) add(el);
    for (const el of queryAll<HTMLElement>("button, [role='button']")) {
        if (NEW_CHAT_LABEL.test(normalizeText(el.textContent ?? ""))) add(el);
    }
    const visible = out.filter(isVisible);
    return visible.length ? visible : out;
}

function whenAvailable(tryOpen: () => boolean, ms = 2000) {
    if (tryOpen()) return true;
    cancelPendingNav();
    const observer = new MutationObserver(() => {
        if (tryOpen()) cancelPendingNav();
    });
    if (document.body) {
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["data-app-action-sidebar-thread-id", "data-sidebar-destination", "aria-label"],
        });
    }
    pendingNav = { observer, timeout: window.setTimeout(cancelPendingNav, ms) };
    return false;
}

/** Open a chat by clicking its official sidebar row. Never hard-navigates; app:// has no /c/{id}. */
export function openConversation(id: string) {
    const tryOpen = () => clickIfPresent(conversationLinks(id)[0]);
    if (tryOpen()) {
        cancelPendingNav();
        return true;
    }
    revealSidebar();
    if (tryOpen()) {
        cancelPendingNav();
        return true;
    }
    return whenAvailable(tryOpen);
}

/** Open New chat / Home via official controls. Never location.assign on app://. */
export function openHome() {
    const tryOpen = () => clickIfPresent(officialHomeControls()[0]);
    if (tryOpen()) {
        cancelPendingNav();
        return true;
    }
    revealSidebar();
    if (tryOpen()) {
        cancelPendingNav();
        return true;
    }
    return whenAvailable(tryOpen);
}

export function projectName(_href: string) {
    return null;
}
