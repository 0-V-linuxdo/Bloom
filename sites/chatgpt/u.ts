/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export type UsppLike = any;

let Uref: UsppLike | null = null;

export function bindApi(U: UsppLike) {
    Uref = U;
}

export function getU(): UsppLike | null {
    return Uref;
}

export const usppNameOf = (name: string) => name === "Settings" ? "settings" : name;

export const bloomNameOf = (name: string) => name === "settings" ? "Settings" : name;
