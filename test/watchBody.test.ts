/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { watchBody } from "../sites/chatgpt/utils/dom";

const sleep = (ms = 25) => new Promise(resolve => setTimeout(resolve, ms));

describe("watchBody", () => {
    const cleanups: (() => void)[] = [];

    afterEach(() => {
        for (const stop of cleanups.splice(0)) stop();
        if (!document.body) {
            document.documentElement.append(document.createElement("body"));
        }
    });

    test("defers observing until document.body exists without throwing or poisoning the observer", async () => {
        document.body?.remove();
        expect(document.body).toBeNull();

        const calls: number[] = [];
        const stop = watchBody(mutations => calls.push(mutations.length));
        cleanups.push(stop);
        expect(calls).toEqual([]);

        const body = document.createElement("body");
        document.documentElement.append(body);
        await sleep();

        expect(calls).toEqual([0]);

        body.append(document.createElement("div"));
        await sleep(40);
        expect(calls.length).toBeGreaterThanOrEqual(2);
    });

    test("does not fire a watcher that unsubscribed before document.body appeared", async () => {
        document.body?.remove();
        expect(document.body).toBeNull();

        let called = 0;
        const stop = watchBody(() => {
            called++;
        });
        stop();

        document.documentElement.append(document.createElement("body"));
        await sleep();
        expect(called).toBe(0);
    });
});
