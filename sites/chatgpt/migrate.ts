/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { parseBag } from "#api/Settings";
import { readStored } from "#utils/storage";

import { getU, usppNameOf } from "./runtime";

export const LEGACY_KEY = "BloomSettings";
const FLAG = "bloom:migrated-to-uspp";

function markMigrated() {
    try {
        localStorage.setItem(FLAG, "1");
    } catch { /* ignore */ }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return !!value && typeof value === "object" && !Array.isArray(value);
}

/** USPP importSettings replaces the whole bag; write keys through the public store API instead. */
function usppHasKey(U: { PlainSettings?: { plugins?: Record<string, unknown>; }; }, name: string, key: string) {
    const row = U.PlainSettings?.plugins?.[name];
    return isRecord(row) && key in row;
}

function applyLegacy(bag: { plugins: Record<string, Record<string, unknown> & { enabled?: boolean; }>; }) {
    const U = getU();
    if (!U) return;
    for (const [id, entry] of Object.entries(bag.plugins)) {
        if (!isRecord(entry)) continue;
        const name = usppNameOf(id);
        if (typeof entry.enabled === "boolean" && !usppHasKey(U, name, "enabled")) {
            U.setPluginEnabled?.(name, entry.enabled);
        }
        const store = U.plugins?.[name]?.settings?.store as Record<string, unknown> | undefined;
        const plain = U.PlainSettings?.plugins as Record<string, Record<string, unknown>> | undefined;
        for (const [key, value] of Object.entries(entry)) {
            if (key === "enabled" || usppHasKey(U, name, key)) continue;
            if (store) store[key] = value;
            else if (plain) (plain[name] ??= {})[key] = value;
        }
    }
}

export function migrateBloomSettings() {
    if (typeof localStorage === "undefined") return;
    const bag = parseBag(readStored(LEGACY_KEY));
    if (bag) applyLegacy(bag);
    markMigrated();
}
