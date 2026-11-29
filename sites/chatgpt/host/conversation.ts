/*
 * Bloom++, a modification for chatgpt.com
 * Copyright (c) 2026 Bloom contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as app from "../app-host/conversation";
import * as web from "../web-host/conversation";
import { bridgeValue, pickHost } from "./bridge";

const impl = () => pickHost(web, app);

export const conversationTitle = bridgeValue(() => impl().conversationTitle, web.conversationTitle);
