/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { bridgeSettingsStore } from "#api/Settings";
import { isHostReady } from "#host/ready";
import { isPanelOpen, togglePanel } from "#plugins/settings/panel";

import { watchFrameworkFloatingEntry } from "../chatgpt/dropFrameworkFloating";
import { bindApi, hookDefinePlugin } from "../chatgpt/runtime";

export default (U: any) => {
    bindApi(U);
    hookDefinePlugin();
    bridgeSettingsStore();

    return U.defineSite({
        id: "chatgpt-app",
        name: "ChatGPT app",
        // USPP match() only compiles "*", "<all_urls>", "*://*/*", http(s), and file.
        // "app://*/*" is treated as a hostname and never matches app:// pages, so the
        // site is not selected and every plugin tagged site:"chatgpt-app" is dropped.
        // This bundle is only CDP-injected on official app:// pages (userscript.json
        // @match stays app://*/*).
        matches: ["*://*/*"],
        ready: () => {
            try { return isHostReady(); } catch { return false; }
        },
        readyTimeout: 8000,
        styleHost: "adopted",
        theme: () => {
            try {
                if (document.documentElement.classList.contains("dark")) return "dark";
                if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
                if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
            } catch { /* ignore */ }
            return "light";
        },
        settingsHost: {
            open() {
                try {
                    if (!isPanelOpen()) togglePanel();
                    return true;
                } catch {
                    return false;
                }
            },
            isOpen() {
                try { return isPanelOpen(); } catch { return false; }
            },
        },
        start() {
            // Factory U, not getU(). Drop uspp.settingsEntry after FloatingHost
            // has painted and subscribed; do not sync-delete in this turn.
            watchFrameworkFloatingEntry(U);
        },
    });
};
