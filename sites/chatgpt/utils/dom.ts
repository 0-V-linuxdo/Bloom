/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "./Logger";

const logger = new Logger("Dom");

type Child = Node | string | null | undefined | false;

export interface ElementProps {
    class?: string;
    text?: string;
    title?: string;
    attrs?: Record<string, string>;
    on?: Partial<{ [K in keyof HTMLElementEventMap]: (event: HTMLElementEventMap[K]) => void }>;
}

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: ElementProps = {}, ...children: Child[]) {
    const el = document.createElement(tag);
    if (props.class) el.className = props.class;
    if (props.text != null) el.textContent = props.text;
    if (props.title) el.title = props.title;
    for (const [name, value] of Object.entries(props.attrs ?? {})) el.setAttribute(name, value);
    for (const [type, handler] of Object.entries(props.on ?? {})) el.addEventListener(type, handler as EventListener);
    for (const child of children) if (child) el.append(child);
    return el;
}

let svgTemplate: HTMLTemplateElement | undefined;

export function svg(markup: string) {
    svgTemplate ??= document.createElement("template");
    svgTemplate.innerHTML = markup.trim();
    return svgTemplate.content.firstElementChild!.cloneNode(true) as SVGSVGElement;
}

export const isVisible = (el: Element | null | undefined): el is HTMLElement =>
    el instanceof HTMLElement && el.isConnected && el.getClientRects().length > 0 && !el.closest("[inert]");

export const visible = <T extends Element>(selector: string, root: ParentNode = document) =>
    [...root.querySelectorAll<T>(selector)].find(isVisible) ?? null;

const HIDDEN_FRAME_MS = 16;
const TICKER_SOURCE = "onmessage=event=>setInterval(()=>postMessage(0),event.data)";

export function every(fn: () => void, ms: number) {
    const timer = setInterval(fn, ms);
    let worker: Worker | undefined;
    try {
        worker = new Worker(URL.createObjectURL(new Blob([TICKER_SOURCE], { type: "text/javascript" })));
        worker.addEventListener("message", fn);
        worker.postMessage(ms);
    } catch {
        worker = undefined;
    }
    return () => {
        clearInterval(timer);
        worker?.terminate();
    };
}

export function nextFrame(fn: () => void) {
    if (document.hidden) setTimeout(fn, HIDDEN_FRAME_MS);
    else requestAnimationFrame(fn);
}

export function frameScheduler(fn: () => void) {
    let queued = false;
    return () => {
        if (queued) return;
        queued = true;
        nextFrame(() => {
            queued = false;
            try {
                fn();
            } catch (e) {
                logger.error("Scheduled task failed", e);
            }
        });
    };
}

type Watcher = (mutations: MutationRecord[]) => void;

const watchers = new Set<Watcher>();
let pending: MutationRecord[] = [];
let bodyObserver: MutationObserver | undefined;
let observedBody: HTMLElement | null = null;
let bodyWaiter: MutationObserver | undefined;

function notifyWatchers(list: Iterable<Watcher>, batch: MutationRecord[]) {
    for (const watcher of list) {
        try {
            watcher(batch);
        } catch (e) {
            logger.error("Body watcher failed", e);
        }
    }
}

const flushWatchers = frameScheduler(() => {
    const batch = pending;
    pending = [];
    notifyWatchers([...watchers], batch);
});

function attachBodyObserver() {
    if (!watchers.size) return false;
    const { body } = document;
    if (bodyObserver && observedBody === body && body?.isConnected) return true;
    bodyObserver?.disconnect();
    bodyObserver = undefined;
    observedBody = null;
    if (!body) return false;
    const observer = new MutationObserver(mutations => {
        pending.push(...mutations);
        flushWatchers();
    });
    observer.observe(body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["inert", "src", "aria-busy", "data-testid", "aria-label", "data-state", "hidden"],
    });
    bodyObserver = observer;
    observedBody = body;
    return true;
}

function waitForBody() {
    if (bodyWaiter || bodyObserver) return;
    bodyWaiter = new MutationObserver(() => {
        if (!document.body) return;
        bodyWaiter?.disconnect();
        bodyWaiter = undefined;
        if (!attachBodyObserver()) return;
        notifyWatchers([...watchers], []);
    });
    bodyWaiter.observe(document, { childList: true, subtree: true });
}

export function watchBody(watcher: Watcher) {
    watchers.add(watcher);
    if (attachBodyObserver()) {
        watcher([]);
    } else {
        waitForBody();
    }
    return () => {
        watchers.delete(watcher);
        if (watchers.size) return;
        bodyWaiter?.disconnect();
        bodyWaiter = undefined;
        bodyObserver?.disconnect();
        bodyObserver = undefined;
        observedBody = null;
        pending = [];
    };
}

export const ownNode = (node: Node) => node instanceof Element && (node.hasAttribute("data-bloom") || !!node.closest("[data-bloom]"));

export const hostMutations = (mutations: MutationRecord[]) => !mutations.length || mutations.some(m => !ownNode(m.target));

const cssContent = (text: string) =>
    `"${text.replaceAll("\\", "\\\\").replaceAll("\"", "\\\"").replaceAll("\n", "\\A ")}"`;

export function overlayText(el: HTMLElement, text: string | null) {
    if (text == null) {
        el.removeAttribute("data-bloom-text");
        el.style.removeProperty("--bloom-text-size");
        el.style.removeProperty("--bloom-text");
        return;
    }
    el.style.setProperty("--bloom-text", cssContent(text));
    if (el.getAttribute("data-bloom-text") === text) return;
    el.setAttribute("data-bloom-text", text);
}
