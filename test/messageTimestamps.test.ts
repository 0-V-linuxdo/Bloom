/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, spyOn, test } from "bun:test";

import { registerPlugins, setPluginEnabled, startPhase } from "../sites/chatgpt/api/PluginManager";
import { writeSetting } from "../sites/chatgpt/api/Settings";
import MessageTimestamps from "../sites/chatgpt/plugins/messageTimestamps";
import { StartAt } from "../sites/chatgpt/utils/types";
import * as generation from "../sites/chatgpt/web-host/generation";

registerPlugins([MessageTimestamps]);

const USER_TIME = Date.UTC(2026, 11, 1, 14, 34, 0);
const FIRST_TIME = Date.UTC(2026, 11, 1, 14, 34, 20);
const SECOND_TIME = Date.UTC(2026, 11, 1, 14, 35, 10);

const frames = async (count = 2) => {
    for (let i = 0; i < count; i++) await new Promise<void>(resolve => {
        requestAnimationFrame(() => resolve());
        setTimeout(() => resolve(), 20);
    });
};

const unitStamp = (id: string) => document.querySelector(`[data-history-message-id="${id}"] time[data-bloom="timestamp"]`);
const assistantStamps = () => document.querySelectorAll("time.bloom-timestamp-assistant");
const userStamp = () => document.querySelector("time.bloom-timestamp-user");

const officialTurn = (extra = "") => `
<div data-turn-key="history-content:tail:1:local:turn-a">
    <div class="scroll-mt-4" data-history-message-id="user-1" data-content-search-unit-key="turn-a:user-1" data-conversation-role="user" data-user-message-bubble="true">
      <h4 data-conversation-role="user">You said:</h4>
      <div>continue</div>
    </div>
    <div data-history-message-id="asst-1" data-content-search-unit-key="turn-a:asst-1">
      <h4 data-conversation-role="assistant">ChatGPT said:</h4>
      <div data-markdown-text-style="assistant-message" class="markdown">first complete reply</div>
    </div>
    <div class="group/activity-header">Used Mac Mini Rdc integration, ran a command</div>
    <div data-history-message-id="asst-2" data-content-search-unit-key="turn-a:asst-2">
      <h4 data-conversation-role="assistant">ChatGPT said:</h4>
      <div data-markdown-text-style="assistant-message" class="markdown">second complete reply</div>
    </div>
    <div class="group/activity-header">Running a command</div>
    ${extra}
  </div>`;

let stateSpy: ReturnType<typeof spyOn> | undefined;

function boot(generating: boolean, html: string) {
    stateSpy?.mockRestore();
    stateSpy = spyOn(generation, "generationState").mockImplementation(() => ({ generating, conversationId: "turn-a" }));
    writeSetting("MessageTimestamps", "stamps", {
        "user-1": USER_TIME,
        "asst-1": FIRST_TIME,
        "asst-2": SECOND_TIME,
    });
    document.body.innerHTML = html;
    startPhase(StartAt.HostReady);
}

afterEach(() => {
    stateSpy?.mockRestore();
    stateSpy = undefined;
    setPluginEnabled(MessageTimestamps, false);
    writeSetting("MessageTimestamps", "enabled");
    writeSetting("MessageTimestamps", "stamps", {});
    document.body.replaceChildren();
    document.adoptedStyleSheets = [];
});

describe("MessageTimestamps tool remounts", () => {
    test("keeps completed assistant times visible while a later tool call is still generating", async () => {
        boot(true, officialTurn());
        await frames();
        expect(userStamp()?.textContent).toBeTruthy();
        expect(unitStamp("asst-1")?.textContent).toBeTruthy();
        expect(unitStamp("asst-2")?.textContent).toBeTruthy();
        expect(assistantStamps().length).toBe(2);
    });

    test("re-attaches a remounted assistant time immediately without waiting for generation to fall", async () => {
        boot(true, officialTurn());
        await frames();
        expect(unitStamp("asst-1")).not.toBeNull();
        unitStamp("asst-1")!.remove();
        expect(unitStamp("asst-1")).toBeNull();
        document.querySelector("[data-turn-key]")!.insertAdjacentHTML(
            "beforeend",
            '<div class="group/activity-header">Searching files</div>',
        );
        await frames();
        expect(unitStamp("asst-1")?.textContent).toBeTruthy();
        expect(unitStamp("asst-2")?.textContent).toBeTruthy();
    });

    test("leaves an empty in-flight writer unstamped until it has message text", async () => {
        boot(true, officialTurn(`
    <div data-history-message-id="asst-3" data-content-search-unit-key="turn-a:asst-3">
      <h4 data-conversation-role="assistant">ChatGPT said:</h4>
    </div>`));
        await frames();
        expect(unitStamp("asst-1")?.textContent).toBeTruthy();
        expect(unitStamp("asst-2")?.textContent).toBeTruthy();
        expect(unitStamp("asst-3")).toBeNull();
    });
});
