/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/thread";
import * as web from "../web-host/thread";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { Turn } from "../web-host/thread";

export const threadScroller = bridgeValue(() => impl().threadScroller, web.threadScroller);
export const unitMessageIds = bridgeValue(() => impl().unitMessageIds, web.unitMessageIds);
export const outerMessageUnits = bridgeValue(() => impl().outerMessageUnits, web.outerMessageUnits);
export const listTurns = bridgeValue(() => impl().listTurns, web.listTurns);
export const turnSummary = bridgeValue(() => impl().turnSummary, web.turnSummary);
export const chainSummary = bridgeValue(() => impl().chainSummary, web.chainSummary);
export const isRole = bridgeValue(() => impl().isRole, web.isRole);
export const hasThreadShell = bridgeValue(() => impl().hasThreadShell, web.hasThreadShell);
export const pageConversationKey = bridgeValue(() => impl().pageConversationKey, web.pageConversationKey);
export const threadRoot = bridgeValue(() => impl().threadRoot, web.threadRoot);
export const searchUnitRole = bridgeValue(() => impl().searchUnitRole, web.searchUnitRole);
export const isReversedScroller = bridgeValue(() => impl().isReversedScroller, web.isReversedScroller);
