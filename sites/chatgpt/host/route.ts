/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/route";
import * as web from "../web-host/route";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { RouteChange } from "../web-host/route";

export const checkRoute = bridgeValue(() => impl().checkRoute, web.checkRoute);
export const onRouteChange = bridgeValue(() => impl().onRouteChange, web.onRouteChange);
export const conversationIdFromHref = bridgeValue(() => impl().conversationIdFromHref, web.conversationIdFromHref);
export const currentConversationId = bridgeValue(() => impl().currentConversationId, web.currentConversationId);
export const isHomePath = bridgeValue(() => impl().isHomePath, web.isHomePath);
export const isProjectHome = bridgeValue(() => impl().isProjectHome, web.isProjectHome);
export const isTemporaryChat = bridgeValue(() => impl().isTemporaryChat, web.isTemporaryChat);
export const sameConversationId = bridgeValue(() => impl().sameConversationId, web.sameConversationId);
