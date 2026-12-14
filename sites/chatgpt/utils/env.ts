/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const PACKAGE_VERSION = "2.1.10";

/** True when the page is the official ChatGPT.app (app: protocol). Used to pick host adapters. */
export function isAppProtocol(): boolean {
    try {
        return typeof location !== "undefined" && location.protocol === "app:";
    } catch {
        return false;
    }
}

/** Feature flag for app-specific CSS and behavior, including unit tests that set BLOOM_APP. */
export function isAppHost(): boolean {
    const flag = (globalThis as { BLOOM_APP?: unknown; }).BLOOM_APP;
    if (typeof flag === "boolean") return flag;
    return isAppProtocol();
}

export function bloomVersion(): string {
    const value = (globalThis as { BLOOM_VERSION?: unknown; }).BLOOM_VERSION;
    if (typeof value === "string" && value) return value;
    return PACKAGE_VERSION;
}
