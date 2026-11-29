/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { bridgeSettingsStore } from "#api/Settings";
import { isHostReady } from "#host/ready";
import { isPanelOpen, togglePanel } from "#plugins/settings/panel";

import { bindApi, getU, hookDefinePlugin } from "./runtime";
import { installNetworkObservers } from "./web-host/network";

export default (U: any) => {
    bindApi(U);
    hookDefinePlugin();
    bridgeSettingsStore();
    if (typeof document !== "undefined" && typeof U.onRequest === "function") {
        try { installNetworkObservers(U); } catch { /* build stub or missing document */ }
    }

    return U.defineSite({
        id: "chatgpt",
        name: "ChatGPT",
        matches: [
            "*://chatgpt.com/*",
            "*://*.chatgpt.com/*",
            "*://chat.openai.com/*",
        ],
        ready: () => {
            try { return isHostReady(); } catch { return false; }
        },
        readyTimeout: 8000,
        styleHost: "adopted",
        network: true,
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
            getU();
        },
    });
};
