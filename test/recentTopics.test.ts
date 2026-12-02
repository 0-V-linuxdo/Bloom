/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { registerPlugins, setPluginEnabled, startPhase } from "../sites/chatgpt/api/PluginManager";
import { readSetting, writeSetting } from "../sites/chatgpt/api/Settings";
import RecentTopics from "../sites/chatgpt/plugins/recentTopics";
import { StartAt } from "../sites/chatgpt/utils/types";

const LOCAL = "local:11111111-1111-4111-8111-111111111111";
const BARE = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";
const TITLES = { [LOCAL]: "Everest", [BARE]: "Everest", [OTHER]: "Pasta" };

registerPlugins([RecentTopics]);

function trapAssign() {
    const assigned: string[] = [];
    const original = location.assign.bind(location);
    Object.defineProperty(location, "assign", {
        configurable: true,
        writable: true,
        value: (url: string) => {
            assigned.push(String(url));
        },
    });
    return {
        assigned,
        restore() {
            Object.defineProperty(location, "assign", { configurable: true, writable: true, value: original });
        },
    };
}

afterEach(() => {
    const proto = Object.getOwnPropertyDescriptor(Location.prototype, "assign")?.value;
    if (typeof proto === "function") Object.defineProperty(location, "assign", { configurable: true, writable: true, value: proto.bind(location) });
    setPluginEnabled(RecentTopics, false);
    writeSetting("RecentTopics", "enabled");
    writeSetting("RecentTopics", "visits", []);
    writeSetting("RecentTopics", "titles", {});
    writeSetting("RecentTopics", "previews", {});
    writeSetting("RecentTopics", "projects", {});
    document.body.replaceChildren();
    history.pushState(null, "", "/");
});

function startRecent(visits: string[]) {
    writeSetting("RecentTopics", "visits", visits);
    writeSetting("RecentTopics", "titles", TITLES);
    startPhase(StartAt.HostReady);
}

function switchRecent() {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
    window.dispatchEvent(new KeyboardEvent("keyup", { key: "Control", bubbles: true, cancelable: true }));
}

describe("RecentTopics", () => {
    test("compacts local: and bare ids into one recent slot", () => {
        history.pushState(null, "", "/");
        startRecent([LOCAL, BARE, "home", OTHER, `local:${OTHER}`]);
        const visits = readSetting("RecentTopics", "visits") as string[];
        expect(visits.filter(key => key === "home" || key.endsWith(BARE) || key.endsWith(OTHER))).toHaveLength(3);
        expect(visits.filter(key => key.endsWith(BARE))).toHaveLength(1);
        expect(visits.filter(key => key.endsWith(OTHER))).toHaveLength(1);
    });

    test("Ctrl+` clicks the sidebar link for a bare id stored as local:", () => {
        const assign = trapAssign();
        try {
            history.pushState(null, "", `/c/${OTHER}`);
            document.body.innerHTML = `<nav>
  <a id="everest" href="/c/${BARE}">Everest</a>
  <a id="pasta" href="/c/${OTHER}">Pasta</a>
</nav>`;
            const clicks: string[] = [];
            document.getElementById("everest")!.addEventListener("click", event => {
                event.preventDefault();
                clicks.push("everest");
            });
            document.getElementById("pasta")!.addEventListener("click", event => {
                event.preventDefault();
                clicks.push("pasta");
            });
            startRecent([`local:${OTHER}`, LOCAL]);
            switchRecent();
            expect(clicks).toEqual(["everest"]);
            expect(assign.assigned).toEqual([]);
        } finally {
            assign.restore();
        }
    });

    test("opens on Ctrl+` keyup when official code swallows the keydown", () => {
        history.pushState(null, "", `/c/${OTHER}`);
        const swallow = new AbortController();
        window.addEventListener("keydown", event => {
            if (event.ctrlKey && (event.code === "Backquote" || event.key === "`")) {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        }, { capture: true, signal: swallow.signal });
        startRecent([LOCAL, OTHER]);
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
        expect(document.querySelector('[data-bloom="recent"]')).toBeNull();
        window.dispatchEvent(new KeyboardEvent("keyup", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
        expect(document.querySelector('[data-bloom="recent"]')).not.toBeNull();
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        expect(document.querySelector('[data-bloom="recent"]')).toBeNull();
        swallow.abort();
    });

    test("keyup fallback still jumps on Control release and does not cycle on keyup", () => {
        const assign = trapAssign();
        try {
            history.pushState(null, "", `/c/${OTHER}`);
            document.body.insertAdjacentHTML("beforeend", `<nav>
  <a id="everest2" href="/c/${BARE}">Everest</a>
  <a id="pasta2" href="/c/${OTHER}">Pasta</a>
</nav>`);
            const clicks: string[] = [];
            document.getElementById("everest2")!.addEventListener("click", event => {
                event.preventDefault();
                clicks.push("everest");
            });
            document.getElementById("pasta2")!.addEventListener("click", event => {
                event.preventDefault();
                clicks.push("pasta");
            });
            const swallow = new AbortController();
            window.addEventListener("keydown", event => {
                if (event.ctrlKey && (event.code === "Backquote" || event.key === "`")) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            }, { capture: true, signal: swallow.signal });
            startRecent([`local:${OTHER}`, LOCAL]);
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
            window.dispatchEvent(new KeyboardEvent("keyup", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
            expect(document.querySelector('[data-bloom="recent"]')).not.toBeNull();
            expect(clicks).toEqual([]);
            window.dispatchEvent(new KeyboardEvent("keyup", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
            expect(clicks).toEqual([]);
            window.dispatchEvent(new KeyboardEvent("keyup", { key: "Control", bubbles: true, cancelable: true }));
            expect(clicks).toEqual(["everest"]);
            expect(assign.assigned).toEqual([]);
            swallow.abort();
        } finally {
            assign.restore();
        }
    });

    test("reopens if the official UI detached the RecentTopics node", () => {
        history.pushState(null, "", `/c/${OTHER}`);
        startRecent([LOCAL, OTHER]);
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
        const first = document.querySelector('[data-bloom="recent"]');
        expect(first).not.toBeNull();
        first!.remove();
        expect(document.querySelector('[data-bloom="recent"]')).toBeNull();
        window.dispatchEvent(new KeyboardEvent("keyup", { key: "`", code: "Backquote", ctrlKey: true, bubbles: true, cancelable: true }));
        const again = document.querySelector('[data-bloom="recent"]');
        expect(again).not.toBeNull();
        expect(again).not.toBe(first);
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    });
});
