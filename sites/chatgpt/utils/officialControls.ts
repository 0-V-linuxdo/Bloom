/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/** Official ChatGPT.app update / download control in the rail account stack. */
const APP_UPDATE = /update available|有可用更新|有更新可用|download (the )?update|install update|restart to (?:update|apply)|reload to (?:update|apply)/i;

export function isOfficialAppUpdateControl(el: Element) {
    const hay = `${el.getAttribute("aria-label") || ""} ${el.getAttribute("title") || ""} ${(el as HTMLElement).innerText || ""}`;
    return APP_UPDATE.test(hay);
}
