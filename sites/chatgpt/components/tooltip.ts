/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { h } from "#utils/dom";
import { clamp } from "#utils/misc";
import { mountOverlay } from "#utils/overlay";

export const TIP = "data-bloom-tip";
export const TIP_SIDE = "data-bloom-tip-side";

const GAP_PX = 6;
const CHROME_GAP_PX = 4;
const EDGE_PX = 8;
const CHROME_DELAY_MS = 200;

let bubble: HTMLElement | undefined;
let current: Element | null = null;
let pending: Element | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;


function overlaps(left: number, top: number, width: number, height: number, el: Element | null) {
    if (!el) return false;
    const box = el.getBoundingClientRect();
    return left < box.right && left + width > box.left && top < box.bottom && top + height > box.top;
}

function usedZoom(el: Element) {
    const value = Number(getComputedStyle(el).zoom);
    return Number.isFinite(value) && value > 0 ? value : 1;
}

function place(target: Element, side: string | null) {
    if (!bubble) return;
    const anchor = target.getBoundingClientRect();
    const { width, height } = bubble.getBoundingClientRect();
    const gap = side ? CHROME_GAP_PX : GAP_PX;
    const midX = anchor.left + anchor.width / 2;
    const midY = anchor.top + anchor.height / 2;
    const leftOf = anchor.left - gap - width;
    const rightOf = anchor.right + gap;
    const above = anchor.top - gap - height;
    const below = anchor.bottom + gap;
    const clampX = (x: number) => clamp(x, EDGE_PX, innerWidth - width - EDGE_PX);
    const clampY = (y: number) => clamp(y, EDGE_PX, innerHeight - height - EDGE_PX);
    let left: number;
    let top: number;
    if (side === "right" || side === "left") {
        const preferRight = side === "right";
        const fitsRight = rightOf + width <= innerWidth - EDGE_PX;
        const fitsLeft = leftOf >= EDGE_PX;
        if (preferRight && fitsRight || !preferRight && !fitsLeft && fitsRight) left = rightOf;
        else if (fitsLeft) left = leftOf;
        else left = clampX(preferRight ? rightOf : leftOf);
        top = clampY(midY - height / 2);
    } else if (side === "bottom" || side === "top") {
        const preferBelow = side === "bottom";
        const fitsBelow = below + height <= innerHeight - EDGE_PX;
        const fitsAbove = above >= EDGE_PX;
        if (preferBelow && fitsBelow || !preferBelow && !fitsAbove && fitsBelow) top = below;
        else if (fitsAbove) top = above;
        else top = clampY(preferBelow ? below : above);
        left = clampX(midX - width / 2);
    } else {
        left = clampX(midX - width / 2);
        const fitsBelow = below + height <= innerHeight - EDGE_PX;
        top = fitsBelow ? below : above;
        // Hint lives in the settings header; default-below would cover the tab row.
        // Official app windows can leave less than EDGE_PX above the icon, so clamp
        // rather than giving up and overlapping the tabs.
        if (overlaps(left, below, width, height, document.querySelector(".bloom-settings-tabs"))) {
            top = clampY(above);
        }
    }
    const zoom = usedZoom(bubble);
    bubble.style.left = `${left / zoom}px`;
    bubble.style.top = `${top / zoom}px`;
}

function render(target: Element) {
    current = target;
    bubble ??= h("div", { class: "bloom-root bloom-tooltip", attrs: { "role": "tooltip", "data-bloom": "tooltip" } });
    bubble.textContent = target.getAttribute(TIP);
    const side = target.getAttribute(TIP_SIDE);
    if (side) bubble.setAttribute("data-side", side);
    else bubble.removeAttribute("data-side");
    mountOverlay(bubble);
    place(target, side);
}

function show(target: Element | null) {
    if (target === current && bubble?.isConnected) return;
    if (target === pending) return;
    pending = target;
    clearTimeout(timer);
    timer = undefined;
    current = null;
    bubble?.remove();
    if (!target) return;
    const delay = target.hasAttribute(TIP_SIDE) ? CHROME_DELAY_MS : 0;
    const run = () => {
        timer = undefined;
        if (pending !== target) return;
        render(target);
    };
    if (delay) timer = setTimeout(run, delay);
    else run();
}

const tipTarget = (node: EventTarget | null) => node instanceof Element ? node.closest(`[${TIP}]`) : null;

export function useTooltips() {
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    document.addEventListener("pointerover", event => show(tipTarget(event.target)), options);
    document.addEventListener("pointerout", event => event.relatedTarget || show(null), options);
    document.addEventListener("focusin", event => event.target instanceof Element && event.target.matches(":focus-visible") && show(tipTarget(event.target)), options);
    document.addEventListener("focusout", () => show(null), options);
    document.addEventListener("pointerdown", () => show(null), options);
    return () => {
        controller.abort();
        show(null);
    };
}
