/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { watchDisabledPlugins } from "#api/PluginManager";
import { watchLandmarks } from "#host/landmarks";
import { bloomVersion, isAppHost } from "#utils/env";
import { Logger } from "#utils/Logger";
import definePlugin, { StartAt } from "#utils/types";

import { getU } from "../../runtime";

const logger = new Logger("Bloom");
const FLOATING_ENTRY_ID = "uspp.settingsEntry";

let stopLandmarks: (() => void) | undefined;

export default definePlugin({
    name: "BloomHost",
    description: "Mounts Bloom++ UI after ChatGPT has hydrated.",
    authors: ["Bloom++"],
    tags: ["ui"],
    icon: "bloom",
    required: true,
    hidden: true,
    startAt: StartAt.HostReady,
    start() {
        const U = getU();
        // SiteReady/HostReady is after paint; FloatingHost has subscribed. A
        // successful delete here emit()s; a no-op means the after-paint drop already ran.
        try { U?.removeSlotItem?.("floating", FLOATING_ENTRY_ID); } catch { /* no floating entry */ }
        stopLandmarks?.();
        stopLandmarks = watchLandmarks();
        watchDisabledPlugins();
        logger.info(`Bloom++ ${bloomVersion()} ${isAppHost() ? "app host " : ""}ready`);
    },
    stop() {
        stopLandmarks?.();
        stopLandmarks = undefined;
    },
});
