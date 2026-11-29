/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/network";
import * as web from "../web-host/network";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { ChainMessage, ConversationData, GenerateEnd,GenerateRequest, Role } from "../web-host/network";

export const parseConversation = bridgeValue(() => impl().parseConversation, web.parseConversation);
export const installNetworkTap = bridgeValue(() => impl().installNetworkTap, web.installNetworkTap);
export const network = bridgeValue(() => impl().network, web.network);
export const conversationData = bridgeValue(() => impl().conversationData, web.conversationData);
export const harvestSettled = bridgeValue(() => impl().harvestSettled, web.harvestSettled);
export const activeGenerateCount = bridgeValue(() => impl().activeGenerateCount, web.activeGenerateCount);
