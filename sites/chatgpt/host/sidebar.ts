/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/sidebar";
import * as web from "../web-host/sidebar";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export type { MountKind, SidebarMount } from "../web-host/sidebar";

export const expandedFooters = bridgeValue(() => impl().expandedFooters, web.expandedFooters);
export const sidebarMounts = bridgeValue(() => impl().sidebarMounts, web.sidebarMounts);
export const textLeaves = bridgeValue(() => impl().textLeaves, web.textLeaves);
export const markIdentity = bridgeValue(() => impl().markIdentity, web.markIdentity);
export const accountMenu = bridgeValue(() => impl().accountMenu, web.accountMenu);
export const sidebarTitle = bridgeValue(() => impl().sidebarTitle, web.sidebarTitle);
export const projectName = bridgeValue(() => impl().projectName, web.projectName);
export const profileChips = bridgeValue(() => impl().profileChips, web.profileChips);
export const conversationLinks = bridgeValue(() => impl().conversationLinks, web.conversationLinks);
export const openConversation = bridgeValue(() => impl().openConversation, web.openConversation);
export const openHome = bridgeValue(() => impl().openHome, web.openHome);
