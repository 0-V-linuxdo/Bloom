/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "#api/Settings";
import { useIdentityMarks } from "#host/identity";
import { Sel } from "#host/selectors";
import { watchBody } from "#utils/dom";
import { isOfficialAppUpdateControl } from "#utils/officialControls";
import definePlugin, { OptionType, StartAt } from "#utils/types";

import { SIDEBAR_PANEL } from "../sidebarOpacity";

const PROFILE = `:is(${Sel.profile}, ${Sel.oldProfile}, [data-bloom-profile], button[aria-label="打开个人资料菜单"])`;
const ROW_ATTR = "data-bloom-identity-row";
const SLOT = `[${ROW_ATTR}="slot"]`;
const FOOTER = `[${ROW_ATTR}="footer"]`;
const AVATAR = "[data-bloom-profile-avatar]";

/**
 * Pick exactly one wrapper per account chip. Official rail: the
 * `rail > :has(profile)` account slot when it is only the avatar chip; if
 * official also stacks Update available / 有可用更新 in that slot, mark the
 * profile wrapper so the update control is not faded. Never the inner
 * flex-col gap-2 or the button alone when the slot is just the chip (those
 * two used to stack 0.5×0.5 on the chip). Expanded Work / chatgpt.com
 * footers climb to the last wrapper that is not the sidebar panel, rail, or
 * conversation list.
 */
export function markIdentityRows(root: ParentNode = document) {
    const keep = new Set<Element>();
    for (const profile of root.querySelectorAll(PROFILE)) {
        const row = pickRow(profile);
        if (!row) continue;
        const kind = rowKind(row);
        if (row.getAttribute(ROW_ATTR) !== kind) row.setAttribute(ROW_ATTR, kind);
        keep.add(row);
    }
    for (const stale of root.querySelectorAll(`[${ROW_ATTR}]`)) {
        if (!keep.has(stale)) stale.removeAttribute(ROW_ATTR);
    }
}

function pickRow(profile: Element): HTMLElement | null {
    const rail = profile.closest(`:is(${Sel.rail}, ${Sel.oldRail})`);
    if (rail) {
        let el = profile.parentElement;
        while (el && el.parentElement !== rail) el = el.parentElement;
        const slot = el ?? (profile instanceof HTMLElement ? profile : null);
        if (!slot) return null;
        const updates = [...slot.querySelectorAll("button, a, [role='button']")].filter(isOfficialAppUpdateControl);
        if (updates.length) {
            let wrap: HTMLElement | null = profile instanceof HTMLElement ? profile : null;
            let cur = profile.parentElement;
            while (cur && cur !== slot) {
                if (updates.some(control => cur!.contains(control))) break;
                wrap = cur;
                cur = cur.parentElement;
            }
            return wrap;
        }
        return slot;
    }
    let choice = profile instanceof HTMLElement ? profile : null;
    let el = profile.parentElement;
    while (el) {
        if (isLarge(el)) break;
        choice = el;
        el = el.parentElement;
    }
    return choice;
}

function isLarge(el: Element) {
    if (el === document.body || el.id === "root" || el.id === "app") return true;
    if (el.matches(`:is(${SIDEBAR_PANEL}, ${Sel.rail}, ${Sel.oldRail}, ${Sel.conversationSidebar})`)) return true;
    return !!(el.matches(`:is(${Sel.sidebarScroll})`) || el.querySelector(`:is(${Sel.sidebarScroll})`));
}

function rowKind(row: HTMLElement): "slot" | "footer" {
    // The avatar wrapper inside a rail slot (when official Update available
    // shares that slot) is still a rail chip, not an expanded footer.
    return row.closest(`:is(${Sel.rail}, ${Sel.oldRail})`) ? "slot" : "footer";
}

const settings = definePluginSettings({
    opacity: { type: OptionType.SLIDER, description: "Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.", min: 0, max: 100, default: 50, unit: "%" },
    fadeAvatar: { type: OptionType.BOOLEAN, description: "Fade the avatar too, including a custom one.", default: false },
});

function css() {
    const { opacity, fadeAvatar } = settings.store;
    if (opacity >= 100) return "";
    const fade = `opacity:${opacity / 100}!important`;
    // A parent opacity cannot leave a child unfaded. When the rail slot is
    // only the avatar chip it is faded once; if official Update available sits
    // in the same slot, pickRow marks the profile wrapper instead so that
    // button stays at full opacity. fadeAvatar still decides whether an
    // expanded row includes the avatar, or only the text beside it.
    const slot = `${SLOT}:not(:hover){${fade}}`;
    if (fadeAvatar) return `${SLOT}:not(:hover),${FOOTER}:not(:hover){${fade}}`;
    const beside = `${FOOTER}:not(:hover) > :not(${AVATAR}, :has(${AVATAR})),${FOOTER}:not(:hover) :has(${AVATAR}) > :not(${AVATAR}, :has(${AVATAR})){${fade}}`;
    return `${slot}${beside}`;
}

let release: (() => void) | undefined;

export default definePlugin({
    name: "SidebarIdentityOpacity",
    description: "Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "user",
    enabledByDefault: true,
    startAt: StartAt.Init,
    settings,
    styles: css,
    start() {
        const unmark = useIdentityMarks();
        const unwatch = watchBody(() => markIdentityRows());
        release = () => {
            unwatch();
            unmark();
        };
    },
    stop() {
        release?.();
        release = undefined;
    },
});
