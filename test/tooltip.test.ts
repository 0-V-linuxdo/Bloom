/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { afterEach, describe, expect, test } from "bun:test";

import { TIP, TIP_SIDE, useTooltips } from "../src/components/tooltip";

const tip = () => document.querySelector<HTMLElement>("[data-bloom=tooltip]");

function box(el: Element, x: number, y: number, width: number, height: number) {
    Object.assign(el, {
        getBoundingClientRect: () => ({
            x, y, width, height, top: y, left: x, right: x + width, bottom: y + height, toJSON() {},
        }),
    });
}

describe("useTooltips", () => {
    let stop: (() => void) | undefined;

    afterEach(() => {
        stop?.();
        stop = undefined;
        document.body.replaceChildren();
    });

    test("panel tips appear immediately without a chrome side", () => {
        stop = useTooltips();
        const mark = document.createElement("span");
        mark.setAttribute(TIP, "This plugin is required for Bloom++ to work");
        document.body.append(mark);
        box(mark, 40, 40, 16, 16);
        mark.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
        const bubble = tip();
        expect(bubble?.textContent).toBe("This plugin is required for Bloom++ to work");
        expect(bubble?.hasAttribute("data-side")).toBe(false);
    });

    test("chrome tips wait and open to the requested side", async () => {
        stop = useTooltips();
        const button = document.createElement("button");
        button.setAttribute(TIP, "Bloom++ settings");
        button.setAttribute(TIP_SIDE, "right");
        document.body.append(button);
        box(button, 8, 990, 40, 40);
        button.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
        expect(tip()).toBeNull();
        await new Promise(resolve => setTimeout(resolve, 80));
        expect(tip()).toBeNull();
        await new Promise(resolve => setTimeout(resolve, 160));
        const bubble = tip();
        expect(bubble?.textContent).toBe("Bloom++ settings");
        expect(bubble?.getAttribute("data-side")).toBe("right");
        const left = Number.parseFloat(bubble?.style.left ?? "");
        expect(left).toBeGreaterThanOrEqual(48);
    });

    test("leaving a chrome tip target before the delay keeps it hidden", async () => {
        stop = useTooltips();
        const button = document.createElement("button");
        button.setAttribute(TIP, "Bloom++ settings");
        button.setAttribute(TIP_SIDE, "right");
        document.body.append(button);
        box(button, 8, 990, 40, 40);
        button.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
        document.body.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
        await new Promise(resolve => setTimeout(resolve, 260));
        expect(tip()).toBeNull();
    });
});
