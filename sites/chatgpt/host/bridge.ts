/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { isAppProtocol } from "#utils/env";

export function pickHost<W extends object, A extends object>(web: W, app: A): W {
    return (isAppProtocol() ? app : web) as unknown as W;
}

export function bridgeValue<T>(read: () => T, sample: T): T {
    if (typeof sample === "function") {
        return ((...args: unknown[]) => (read() as (...a: unknown[]) => unknown)(...args)) as T;
    }
    return new Proxy({} as object, {
        get(_t, prop) {
            const target = read() as Record<PropertyKey, unknown>;
            const value = target[prop];
            return typeof value === "function" ? (value as (...a: never[]) => unknown).bind(target) : value;
        },
        set(_t, prop, value) {
            (read() as Record<PropertyKey, unknown>)[prop] = value;
            return true;
        },
        has(_t, prop) {
            return prop in (read() as object);
        },
    }) as T;
}
