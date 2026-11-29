/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Core Settings floating entry when GM.menu is absent (official app @grant none). */
export const FRAMEWORK_FLOATING_ENTRY_ID = "uspp.settingsEntry";

type UsppSlots = {
    removeSlotItem?(slot: string, id: string): void;
    onSlotChange?(slot: string, fn: (...args: unknown[]) => void): unknown;
};

/**
 * Preact 10.29 afterNextFrame: rAF + setTimeout (RAF_TIMEOUT 35). FloatingHost's
 * useSubscription/useEffect flushes on the same schedule, so a delete scheduled
 * this way runs after that subscribe and removeSlotItem's emit can re-render.
 */
function afterNextFrame(callback: () => void) {
    const hasRaf = typeof requestAnimationFrame === "function";
    let raf = 0;
    const done = () => {
        clearTimeout(timeout);
        if (hasRaf && raf) cancelAnimationFrame(raf);
        setTimeout(callback, 0);
    };
    const timeout = setTimeout(done, 35);
    if (hasRaf) raf = requestAnimationFrame(done);
}

function drop(U: UsppSlots) {
    try { U.removeSlotItem?.("floating", FRAMEWORK_FLOATING_ENTRY_ID); } catch { /* no entry */ }
}

/**
 * Do not delete in the same turn as Core Settings' addFloatingEntry / first paint.
 * removeSlotItem only emit()s on a successful delete; a later retry on an empty map
 * leaves a stale FloatingHost tree. After the host has painted and subscribed,
 * delete immediately (including onSlotChange re-adds).
 */
export function watchFrameworkFloatingEntry(U: UsppSlots | null | undefined): () => void {
    if (!U) return () => {};

    let cancelled = false;
    let hostReady = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const dropWhenHostCanHear = () => {
        if (cancelled) return;
        if (hostReady) {
            drop(U);
            return;
        }
        afterNextFrame(() => {
            if (cancelled) return;
            hostReady = true;
            drop(U);
        });
    };

    dropWhenHostCanHear();
    // Delayed first paint: ensureRoot retry ~300ms, tryMount ~500ms, then after-paint subscribe.
    // Only emits if the item is still in the map (first after-paint ran before the host mounted).
    for (const ms of [350, 600]) timers.push(setTimeout(dropWhenHostCanHear, ms));

    const off = U.onSlotChange?.("floating", dropWhenHostCanHear);
    return () => {
        cancelled = true;
        for (const t of timers) clearTimeout(t);
        if (typeof off === "function") off();
    };
}
