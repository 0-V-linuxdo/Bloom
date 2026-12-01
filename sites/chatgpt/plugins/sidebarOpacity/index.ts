/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "#api/Settings";
import { Sel } from "#host/selectors";
import definePlugin, { OptionType, StartAt } from "#utils/types";

const APP_SHELL = "#app-shell-sidebar";
const LEFT_PANEL = "aside.app-shell-left-panel";
const OLD_SLIDEOVER = "#stage-slideover-sidebar";
const SCROLL = `:is(${Sel.sidebarScroll})`;

/**
 * One wrapper for the left sidebar (icon rail + conversation list).
 * Nested duplicates are excluded so opacity is applied once, not compounded.
 * Does not match the thread, composer, or window header.
 *
 * Official/app shells use #app-shell-sidebar (or the left panel when that id
 * is absent). chatgpt.com fallbacks are limited to direct #app / body children
 * so a history nav or rail already inside those panels is not faded again.
 */
export const SIDEBAR_PANEL_PARTS = [
    APP_SHELL,
    `${LEFT_PANEL}:not(:has(${APP_SHELL}))`,
    OLD_SLIDEOVER,
    `#app > nav:has(> ${SCROLL})`,
    `#app > ${Sel.rail}`,
    `body > nav:has(> ${SCROLL})`,
    `body > ${Sel.rail}`,
];

export const SIDEBAR_PANEL = SIDEBAR_PANEL_PARTS.join(", ");

const settings = definePluginSettings({
    opacity: {
        type: OptionType.SLIDER,
        description: "Opacity of the left sidebar, including the icon rail and conversation list. It returns to full opacity on hover.",
        min: 0,
        max: 100,
        default: 50,
        unit: "%",
    },
});

function css() {
    const { opacity } = settings.store;
    if (opacity >= 100) return "";
    const fade = SIDEBAR_PANEL_PARTS.map(sel => `${sel}:not(:hover)`).join(",");
    return `${fade}{opacity:${opacity / 100}!important}`;
}

export default definePlugin({
    name: "SidebarOpacity",
    description: "Fade the left sidebar (icon rail and conversation list). It returns to full opacity on hover.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "layout",
    enabledByDefault: true,
    startAt: StartAt.Init,
    settings,
    styles: css,
});
