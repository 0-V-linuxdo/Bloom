/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { destroyPlugins, plugins } from "#api/PluginManager";
import baseCss from "#components/base.css.js";
import { startGeneration } from "#host/generation";
import { closePanel, isPanelOpen, togglePanel } from "#plugins/settings/panel";
import { dropBloomStyles, registerStyle } from "#utils/css";
import { bloomVersion, isAppHost } from "#utils/env";
import { bindBloom, retireBloom, sweepBloomChrome } from "#utils/instance";
import { Logger } from "#utils/Logger";
import { pageWindow } from "#utils/misc";
import definePlugin, { StartAt } from "#utils/types";

import { watchFrameworkFloatingEntry } from "../../dropFrameworkFloating";
import { migrateBloomSettings } from "../../migrate";
import { getU } from "../../runtime";

const logger = new Logger("Bloom");
const SHORTCUT = "__bloomOnShortcut";
type ShortcutHost = { [SHORTCUT]?: (event: KeyboardEvent) => void };

let stopFloating: (() => void) | undefined;

function unwatchFrameworkFloatingEntry() {
    stopFloating?.();
    stopFloating = undefined;
}

function onShortcut(event: KeyboardEvent) {
    if (event.isComposing || !event.shiftKey || !(event.metaKey || event.ctrlKey)) return;
    if (event.key !== "b" && event.key !== "B") return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    const ours = isPanelOpen();
    closePanel();
    for (const el of document.querySelectorAll("[data-bloom='settings']")) el.remove();
    if (!ours) togglePanel();
}

function bindShortcut() {
    const host = pageWindow as ShortcutHost;
    if (host[SHORTCUT]) document.removeEventListener("keydown", host[SHORTCUT], true);
    host[SHORTCUT] = onShortcut;
    document.addEventListener("keydown", onShortcut, true);
}

function unbindShortcut() {
    document.removeEventListener("keydown", onShortcut, true);
    const host = pageWindow as ShortcutHost;
    if (host[SHORTCUT] === onShortcut) delete host[SHORTCUT];
}

export const Bloom = {
    get VERSION() { return bloomVersion(); },
    get plugins() { return plugins; },
    destroy() {
        unbindShortcut();
        destroyPlugins();
        dropBloomStyles();
        sweepBloomChrome();
    },
};

export default definePlugin({
    name: "BloomBoot",
    description: "Starts Bloom++ host services and migrates settings.",
    authors: ["Bloom++"],
    tags: ["ui"],
    icon: "bloom",
    required: true,
    hidden: true,
    startAt: StartAt.Init,
    start() {
        migrateBloomSettings();
        retireBloom((pageWindow as { Bloom?: typeof Bloom; }).Bloom);
        bindBloom(Bloom);
        registerStyle("base", baseCss);
        startGeneration();
        if (isAppHost()) {
            bindShortcut();
            unwatchFrameworkFloatingEntry();
            stopFloating = watchFrameworkFloatingEntry(getU());
        }
        logger.info(`Bloom++ ${Bloom.VERSION} ${isAppHost() ? "app host " : ""}starting`);
    },
    stop() {
        unwatchFrameworkFloatingEntry();
        Bloom.destroy();
    },
});
