/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { whenBody } from "../web-host/ready";
import { Sel } from "./selectors";

const HOST_READY_CAP_MS = 8000;
const HYDRATION_POLL_MS = 100;
const REACT_FIBER = "__reactFiber$";

export { whenBody, whenDomReady } from "../web-host/ready";

const hasExpando = (target: object, prefix: string) =>
    Object.keys((target as { wrappedJSObject?: object; }).wrappedJSObject ?? target).some(key => key.startsWith(prefix));

/** Official app hydrates shell landmarks; the React fiber is not on document.body. */
const shellRoot = () => document.querySelector(Sel.rail) ?? document.body;

export const isHydrated = (el: Element) => hasExpando(el, REACT_FIBER);

export const isHostReady = () => {
    const root = shellRoot();
    return !!root && hasExpando(root, REACT_FIBER);
};

export async function whenHostReady() {
    await whenBody();
    const deadline = Date.now() + HOST_READY_CAP_MS;
    while (!isHostReady() && Date.now() < deadline) await new Promise(resolve => setTimeout(resolve, HYDRATION_POLL_MS));
}
