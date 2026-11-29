/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "#api/Settings";
import { whenBody } from "#host/ready";
import { Sel } from "#host/selectors";
import { hideRule } from "#utils/css";
import { hostMutations, watchBody } from "#utils/dom";
import { normalizeText } from "#utils/misc";
import definePlugin, { OptionType, StartAt } from "#utils/types";

const MARK = "data-bloom-new-chat";
const NEW_CHAT = /^(?:new chat|新聊天)$/i;
const EXCLUDE = `[data-bloom], [data-app-action-sidebar-project-row], ${Sel.rail}, ${Sel.oldRail}`;
const SCOPE = `${Sel.oldSidebar}, #app-shell-sidebar, [data-sidebar-navigation-root], nav`;
const TARGETS = `button, a, [role="button"], [${MARK}]`;

const settings = definePluginSettings({
    hideSidebarNewChat: { type: OptionType.BOOLEAN, description: "Hide the full-width New chat button under the sidebar header.", default: true },
});

let unwatch: (() => void) | undefined;
let active = false;

function isCapsule(el: Element) {
    if (el.closest(EXCLUDE) || !el.closest(SCOPE)) return false;
    if (el instanceof HTMLAnchorElement) {
        try {
            const url = new URL(el.href, location.origin);
            if (url.origin !== location.origin || url.pathname !== "/") return false;
        } catch {
            return false;
        }
    }
    return NEW_CHAT.test(normalizeText(el.textContent ?? ""));
}

function markCapsules(mutations: MutationRecord[]) {
    if (!hostMutations(mutations)) return;
    for (const el of document.querySelectorAll(TARGETS)) {
        if (!isCapsule(el)) el.removeAttribute(MARK);
        else if (!el.hasAttribute(MARK)) el.setAttribute(MARK, "");
    }
}

export default definePlugin({
    name: "NoSidebarNewChat",
    description: "Hide the full-width New chat button under the sidebar header. The Recents plus and the rail stay.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "edit",
    enabledByDefault: true,
    startAt: StartAt.Init,
    settings,
    styles: () => hideRule(settings.store.hideSidebarNewChat
        ? [`[${MARK}]`, `div:has(> [${MARK}]:only-child)`, `div:has(> div:only-child > [${MARK}]:only-child)`]
        : []),
    start() {
        active = true;
        void whenBody().then(() => {
            if (active && !unwatch) unwatch = watchBody(markCapsules);
        });
    },
    stop() {
        active = false;
        unwatch?.();
        unwatch = undefined;
        for (const el of document.querySelectorAll(`[${MARK}]`)) el.removeAttribute(MARK);
    },
});
